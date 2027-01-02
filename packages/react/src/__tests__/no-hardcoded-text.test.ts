import { describe, expect, it } from 'vitest';
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import ts from 'typescript';

// Every text a person can read or hear comes from the labels (src/labels), so a
// consumer can translate all of it. A text written into a component fails here.
const SRC = join(process.cwd(), 'src');
const TEXT_ATTRIBUTES = new Set(['title', 'placeholder', 'aria-label', 'alt', 'label']);
// Names of keys and events, compared with and never shown.
const NOT_SHOWN = /^(Enter|Escape|Tab|Backspace|Delete|Home|End|F2|Shift|Control|Meta|Arrow(Up|Down|Left|Right)|Mac|Files)$/;

function sourceFiles(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) return name === '__tests__' || name === 'labels' ? [] : sourceFiles(path);
    return /\.(ts|tsx)$/.test(name) && !/\.test\./.test(name) ? [path] : [];
  });
}

const hasLetters = (text: string) => /\p{L}{2,}/u.test(text);

/** The texts written into one source file, as "line: text". */
export function hardcodedTexts(source: string, fileName = 'file.tsx'): string[] {
  const file = ts.createSourceFile(fileName, source, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
  const found = new Set<string>();
  const report = (node: ts.Node, text: string) =>
    found.add(`${file.getLineAndCharacterOfPosition(node.getStart(file)).line + 1}: ${text.trim()}`);

  // `WORDS.map((word) => ... {word} ...)`: words of an array reach the screen through a variable.
  const loopedWords = new Set<string>();
  const wordLists = new Set([...source.matchAll(/const (\w+)(?:: [^=]+)? = \[\s*'\p{L}{2,}'/gu)].map((m) => m[1]));
  for (const [, list, item] of source.matchAll(/(\w+)\.map\(\((\w+)/g)) if (wordLists.has(list)) loopedWords.add(item);

  // `shown`: inside JSX children, a text attribute or a `label` property, where every literal is read by a person.
  const visit = (node: ts.Node, shown: boolean): void => {
    // An Error is for the developer; what a person reads about it is a label.
    if (ts.isNewExpression(node) && node.expression.getText(file) === 'Error') return;
    if (ts.isImportDeclaration(node) || ts.isTypeNode(node) || ts.isThrowStatement(node)) return;
    if (ts.isCallExpression(node) && /^console\./.test(node.expression.getText(file))) return;
    if (ts.isJsxElement(node) && node.openingElement.tagName.getText(file) === 'style') return;
    if (ts.isJsxText(node)) {
      // One letter alone is a sign (the cross of a button), as long as the button has a label.
      if (hasLetters(node.text)) report(node, node.text);
      return;
    }
    // A variable drawn as it is, looped over words of this file: the words need labels.
    if (ts.isJsxExpression(node) && ts.isJsxElement(node.parent) && node.expression && ts.isIdentifier(node.expression) && loopedWords.has(node.expression.text)) report(node, node.expression.text);
    if (ts.isJsxAttribute(node)) {
      const isText = TEXT_ATTRIBUTES.has(node.name.getText(file));
      if (node.initializer) visit(node.initializer, isText);
      return;
    }
    if (ts.isJsxExpression(node)) {
      const child = ts.isJsxElement(node.parent) || ts.isJsxFragment(node.parent);
      if (node.expression) visit(node.expression, child || shown);
      return;
    }
    if (ts.isPropertyAssignment(node) && node.name.getText(file) === 'label') {
      visit(node.initializer, true);
      return;
    }
    // A comparison or a lookup key is not shown, whatever stands around it.
    if (ts.isBinaryExpression(node) && /^[!=]==?$/.test(node.operatorToken.getText(file))) return;
    if (ts.isElementAccessExpression(node)) return visit(node.expression, shown);
    if (ts.isCallExpression(node) || ts.isArrowFunction(node) || ts.isFunctionExpression(node)) {
      ts.forEachChild(node, (child) => visit(child, false));
      return;
    }
    if (ts.isStringLiteral(node) || ts.isNoSubstitutionTemplateLiteral(node)) {
      const sentence = /^\(?\p{Lu}\p{Ll}/u.test(node.text);
      if (hasLetters(node.text) && !NOT_SHOWN.test(node.text) && (shown || sentence)) report(node, node.text);
      return;
    }
    if (ts.isTemplateExpression(node)) {
      const parts = [node.head.text, ...node.templateSpans.map((span) => span.literal.text)];
      const words = parts.some((part) => /^\p{Lu}\p{Ll}|(^|\s)\p{L}{3,}$|^ \p{L}{3,}/u.test(part) && !/[(:;]/.test(part));
      if (shown ? parts.some(hasLetters) : words) report(node, parts.join('…'));
      node.templateSpans.forEach((span) => visit(span.expression, shown));
      return;
    }
    ts.forEachChild(node, (child) => visit(child, shown));
  };
  visit(file, false);
  return [...found];
}

describe('texts in the package source', () => {
  it('finds each way a text can be written into a component', () => {
    const texts = hardcodedTexts(`
      const DAYS = ['Sun'];
      const options = [{ value: 'is', label: 'is not' }];
      const days = \`\${n} days\`;
      const A = () => <p title="close" aria-label={\`Resize \${x}\`}>hello {open ? 'yes' : 'no'} {n} {n === 1 ? 'result' : 'results'}</p>;
    `).map((entry) => entry.replace(/^\d+: /, ''));
    expect(texts).toEqual(['Sun', 'is not', '… days', 'close', 'Resize …', 'hello', 'yes', 'no', 'result', 'results']);
  });

  it('finds words of an array that are drawn through a variable', () => {
    const found = hardcodedTexts(`const C = ['gray', 'red'] as const; const A = () => C.map((c) => <p key={c}>{c}</p>);`);
    expect(found).toEqual(['1: c']);
  });

  it('leaves code alone: keys, styles and comparisons', () => {
    expect(
      hardcodedTexts(`
        if (e.key === 'Enter') setType('date');
        const B = () => <p className="dt-row" style={{ border: \`1px solid \${color}\` }}>{type === 'date' ? <i /> : null}</p>;
      `)
    ).toEqual([]);
  });

  it('comes from the labels everywhere', () => {
    const offenders = sourceFiles(SRC).flatMap((path) =>
      hardcodedTexts(readFileSync(path, 'utf8'), path).map((entry) => `${relative(SRC, path)}:${entry}`)
    );
    expect(offenders).toEqual([]);
  });
});
