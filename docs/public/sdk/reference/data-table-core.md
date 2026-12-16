---
title: "@marlinjai/data-table-core"
description: "Every export of @marlinjai/data-table-core, generated from its source with TypeDoc"
order: 2
type: documentation
tags: [data-table, sdk, reference, generated]
projects: [data-table]
---

# @marlinjai/data-table-core

Types and the DatabaseAdapter interface shared by the React package and every adapter.

## Classes

### `abstract` BaseDatabaseAdapter

Abstract base class with common utilities

#### Extended by

- [`MemoryAdapter`](/data-table/sdk/reference/data-table-adapter-memory#memoryadapter)
- [`D1Adapter`](/data-table/sdk/reference/data-table-adapter-d1#d1adapter)
- [`PrismaAdapter`](/data-table/sdk/reference/data-table-adapter-prisma#prismaadapter)

#### Implements

- [`DatabaseAdapter`](#databaseadapter)

#### Constructors

##### Constructor

```ts
new BaseDatabaseAdapter(): BaseDatabaseAdapter;
```

###### Returns

[`BaseDatabaseAdapter`](#abstract-basedatabaseadapter)

#### Methods

##### addFileReference()

```ts
abstract addFileReference(input): Promise<FileReference>;
```

Add a file reference to a cell

###### Parameters

| Parameter | Type |
| ------ | ------ |
| `input` | [`CreateFileRefInput`](#createfilerefinput) |

###### Returns

`Promise`\<[`FileReference`](#filereference)\>

###### Implementation of

[`DatabaseAdapter`](#databaseadapter).[`addFileReference`](#addfilereference-1)

##### archiveRow()

```ts
abstract archiveRow(rowId): Promise<void>;
```

Archive a row (soft delete)

###### Parameters

| Parameter | Type |
| ------ | ------ |
| `rowId` | `string` |

###### Returns

`Promise`\<`void`\>

###### Implementation of

[`DatabaseAdapter`](#databaseadapter).[`archiveRow`](#archiverow-1)

##### bulkArchiveRows()

```ts
abstract bulkArchiveRows(rowIds): Promise<void>;
```

Bulk archive rows

###### Parameters

| Parameter | Type |
| ------ | ------ |
| `rowIds` | `string`[] |

###### Returns

`Promise`\<`void`\>

###### Implementation of

[`DatabaseAdapter`](#databaseadapter).[`bulkArchiveRows`](#bulkarchiverows-1)

##### bulkCreateRows()

```ts
abstract bulkCreateRows(inputs): Promise<Row[]>;
```

Bulk create rows

###### Parameters

| Parameter | Type |
| ------ | ------ |
| `inputs` | [`CreateRowInput`](#createrowinput)[] |

###### Returns

`Promise`\<[`Row`](#row)[]\>

###### Implementation of

[`DatabaseAdapter`](#databaseadapter).[`bulkCreateRows`](#bulkcreaterows-1)

##### bulkDeleteRows()

```ts
abstract bulkDeleteRows(rowIds): Promise<void>;
```

Bulk delete rows

###### Parameters

| Parameter | Type |
| ------ | ------ |
| `rowIds` | `string`[] |

###### Returns

`Promise`\<`void`\>

###### Implementation of

[`DatabaseAdapter`](#databaseadapter).[`bulkDeleteRows`](#bulkdeleterows-1)

##### createColumn()

```ts
abstract createColumn(input): Promise<Column>;
```

Create a new column

###### Parameters

| Parameter | Type |
| ------ | ------ |
| `input` | [`CreateColumnInput`](#createcolumninput) |

###### Returns

`Promise`\<[`Column`](#column)\>

###### Implementation of

[`DatabaseAdapter`](#databaseadapter).[`createColumn`](#createcolumn-1)

##### createRelation()

```ts
abstract createRelation(input): Promise<void>;
```

Create a relation between rows

###### Parameters

| Parameter | Type |
| ------ | ------ |
| `input` | [`CreateRelationInput`](#createrelationinput) |

###### Returns

`Promise`\<`void`\>

###### Implementation of

[`DatabaseAdapter`](#databaseadapter).[`createRelation`](#createrelation-1)

##### createRow()

```ts
abstract createRow(input): Promise<Row>;
```

Create a new row

###### Parameters

| Parameter | Type |
| ------ | ------ |
| `input` | [`CreateRowInput`](#createrowinput) |

###### Returns

`Promise`\<[`Row`](#row)\>

###### Implementation of

[`DatabaseAdapter`](#databaseadapter).[`createRow`](#createrow-1)

##### createSelectOption()

```ts
abstract createSelectOption(input): Promise<SelectOption>;
```

Create a select option

###### Parameters

| Parameter | Type |
| ------ | ------ |
| `input` | [`CreateSelectOptionInput`](#createselectoptioninput) |

###### Returns

`Promise`\<[`SelectOption`](#selectoption)\>

###### Implementation of

[`DatabaseAdapter`](#databaseadapter).[`createSelectOption`](#createselectoption-1)

##### createTable()

```ts
abstract createTable(input): Promise<Table>;
```

Create a new table

###### Parameters

| Parameter | Type |
| ------ | ------ |
| `input` | [`CreateTableInput`](#createtableinput) |

###### Returns

`Promise`\<[`Table`](#table)\>

###### Implementation of

[`DatabaseAdapter`](#databaseadapter).[`createTable`](#createtable-1)

##### createView()

```ts
abstract createView(input): Promise<View>;
```

Create a new view

###### Parameters

| Parameter | Type |
| ------ | ------ |
| `input` | [`CreateViewInput`](#createviewinput) |

###### Returns

`Promise`\<[`View`](#view)\>

###### Implementation of

[`DatabaseAdapter`](#databaseadapter).[`createView`](#createview-1)

##### deleteColumn()

```ts
abstract deleteColumn(columnId): Promise<void>;
```

Delete a column

###### Parameters

| Parameter | Type |
| ------ | ------ |
| `columnId` | `string` |

###### Returns

`Promise`\<`void`\>

###### Implementation of

[`DatabaseAdapter`](#databaseadapter).[`deleteColumn`](#deletecolumn-1)

##### deleteRelation()

```ts
abstract deleteRelation(
   sourceRowId, 
   columnId, 
   targetRowId
): Promise<void>;
```

Delete a relation

###### Parameters

| Parameter | Type |
| ------ | ------ |
| `sourceRowId` | `string` |
| `columnId` | `string` |
| `targetRowId` | `string` |

###### Returns

`Promise`\<`void`\>

###### Implementation of

[`DatabaseAdapter`](#databaseadapter).[`deleteRelation`](#deleterelation-1)

##### deleteRow()

```ts
abstract deleteRow(rowId): Promise<void>;
```

Delete a row permanently

###### Parameters

| Parameter | Type |
| ------ | ------ |
| `rowId` | `string` |

###### Returns

`Promise`\<`void`\>

###### Implementation of

[`DatabaseAdapter`](#databaseadapter).[`deleteRow`](#deleterow-1)

##### deleteSelectOption()

```ts
abstract deleteSelectOption(optionId): Promise<void>;
```

Delete a select option

###### Parameters

| Parameter | Type |
| ------ | ------ |
| `optionId` | `string` |

###### Returns

`Promise`\<`void`\>

###### Implementation of

[`DatabaseAdapter`](#databaseadapter).[`deleteSelectOption`](#deleteselectoption-1)

##### deleteTable()

```ts
abstract deleteTable(tableId): Promise<void>;
```

Delete a table and all its data

###### Parameters

| Parameter | Type |
| ------ | ------ |
| `tableId` | `string` |

###### Returns

`Promise`\<`void`\>

###### Implementation of

[`DatabaseAdapter`](#databaseadapter).[`deleteTable`](#deletetable-1)

##### deleteView()

```ts
abstract deleteView(viewId): Promise<void>;
```

Delete a view

###### Parameters

| Parameter | Type |
| ------ | ------ |
| `viewId` | `string` |

###### Returns

`Promise`\<`void`\>

###### Implementation of

[`DatabaseAdapter`](#databaseadapter).[`deleteView`](#deleteview-1)

##### generateId()

```ts
protected generateId(): string;
```

Generate a unique ID

###### Returns

`string`

##### getColumn()

```ts
abstract getColumn(columnId): Promise<Column | null>;
```

Get a column by ID

###### Parameters

| Parameter | Type |
| ------ | ------ |
| `columnId` | `string` |

###### Returns

`Promise`\<[`Column`](#column) \| `null`\>

###### Implementation of

[`DatabaseAdapter`](#databaseadapter).[`getColumn`](#getcolumn-1)

##### getColumns()

```ts
abstract getColumns(tableId): Promise<Column[]>;
```

Get all columns for a table

###### Parameters

| Parameter | Type |
| ------ | ------ |
| `tableId` | `string` |

###### Returns

`Promise`\<[`Column`](#column)[]\>

###### Implementation of

[`DatabaseAdapter`](#databaseadapter).[`getColumns`](#getcolumns-1)

##### getFileReferences()

```ts
abstract getFileReferences(rowId, columnId): Promise<FileReference[]>;
```

Get all file references for a cell

###### Parameters

| Parameter | Type |
| ------ | ------ |
| `rowId` | `string` |
| `columnId` | `string` |

###### Returns

`Promise`\<[`FileReference`](#filereference)[]\>

###### Implementation of

[`DatabaseAdapter`](#databaseadapter).[`getFileReferences`](#getfilereferences-1)

##### getRelatedRows()

```ts
abstract getRelatedRows(rowId, columnId): Promise<Row[]>;
```

Get all related rows for a row/column

###### Parameters

| Parameter | Type |
| ------ | ------ |
| `rowId` | `string` |
| `columnId` | `string` |

###### Returns

`Promise`\<[`Row`](#row)[]\>

###### Implementation of

[`DatabaseAdapter`](#databaseadapter).[`getRelatedRows`](#getrelatedrows-1)

##### getRelationsForRow()

```ts
abstract getRelationsForRow(rowId): Promise<object[]>;
```

Get all relations for a row

###### Parameters

| Parameter | Type |
| ------ | ------ |
| `rowId` | `string` |

###### Returns

`Promise`\<`object`[]\>

###### Implementation of

[`DatabaseAdapter`](#databaseadapter).[`getRelationsForRow`](#getrelationsforrow-1)

##### getRow()

```ts
abstract getRow(rowId): Promise<Row | null>;
```

Get a row by ID

###### Parameters

| Parameter | Type |
| ------ | ------ |
| `rowId` | `string` |

###### Returns

`Promise`\<[`Row`](#row) \| `null`\>

###### Implementation of

[`DatabaseAdapter`](#databaseadapter).[`getRow`](#getrow-1)

##### getRows()

```ts
abstract getRows(tableId, query?): Promise<QueryResult<Row>>;
```

Get rows with filtering, sorting, and pagination

###### Parameters

| Parameter | Type |
| ------ | ------ |
| `tableId` | `string` |
| `query?` | [`QueryOptions`](#queryoptions) |

###### Returns

`Promise`\<[`QueryResult`](#queryresult)\<[`Row`](#row)\>\>

###### Implementation of

[`DatabaseAdapter`](#databaseadapter).[`getRows`](#getrows-1)

##### getSelectOptions()

```ts
abstract getSelectOptions(columnId): Promise<SelectOption[]>;
```

Get all options for a column

###### Parameters

| Parameter | Type |
| ------ | ------ |
| `columnId` | `string` |

###### Returns

`Promise`\<[`SelectOption`](#selectoption)[]\>

###### Implementation of

[`DatabaseAdapter`](#databaseadapter).[`getSelectOptions`](#getselectoptions-1)

##### getTable()

```ts
abstract getTable(tableId): Promise<Table | null>;
```

Get a table by ID

###### Parameters

| Parameter | Type |
| ------ | ------ |
| `tableId` | `string` |

###### Returns

`Promise`\<[`Table`](#table) \| `null`\>

###### Implementation of

[`DatabaseAdapter`](#databaseadapter).[`getTable`](#gettable-1)

##### getView()

```ts
abstract getView(viewId): Promise<View | null>;
```

Get a view by ID

###### Parameters

| Parameter | Type |
| ------ | ------ |
| `viewId` | `string` |

###### Returns

`Promise`\<[`View`](#view) \| `null`\>

###### Implementation of

[`DatabaseAdapter`](#databaseadapter).[`getView`](#getview-1)

##### getViews()

```ts
abstract getViews(tableId): Promise<View[]>;
```

Get all views for a table

###### Parameters

| Parameter | Type |
| ------ | ------ |
| `tableId` | `string` |

###### Returns

`Promise`\<[`View`](#view)[]\>

###### Implementation of

[`DatabaseAdapter`](#databaseadapter).[`getViews`](#getviews-1)

##### listTables()

```ts
abstract listTables(workspaceId): Promise<Table[]>;
```

List all tables in a workspace

###### Parameters

| Parameter | Type |
| ------ | ------ |
| `workspaceId` | `string` |

###### Returns

`Promise`\<[`Table`](#table)[]\>

###### Implementation of

[`DatabaseAdapter`](#databaseadapter).[`listTables`](#listtables-1)

##### removeFileReference()

```ts
abstract removeFileReference(fileRefId): Promise<void>;
```

Remove a file reference

###### Parameters

| Parameter | Type |
| ------ | ------ |
| `fileRefId` | `string` |

###### Returns

`Promise`\<`void`\>

###### Implementation of

[`DatabaseAdapter`](#databaseadapter).[`removeFileReference`](#removefilereference-1)

##### reorderColumns()

```ts
abstract reorderColumns(tableId, columnIds): Promise<void>;
```

Reorder columns

###### Parameters

| Parameter | Type |
| ------ | ------ |
| `tableId` | `string` |
| `columnIds` | `string`[] |

###### Returns

`Promise`\<`void`\>

###### Implementation of

[`DatabaseAdapter`](#databaseadapter).[`reorderColumns`](#reordercolumns-1)

##### reorderFileReferences()

```ts
abstract reorderFileReferences(
   rowId, 
   columnId, 
   fileRefIds
): Promise<void>;
```

Reorder file references

###### Parameters

| Parameter | Type |
| ------ | ------ |
| `rowId` | `string` |
| `columnId` | `string` |
| `fileRefIds` | `string`[] |

###### Returns

`Promise`\<`void`\>

###### Implementation of

[`DatabaseAdapter`](#databaseadapter).[`reorderFileReferences`](#reorderfilereferences-1)

##### reorderSelectOptions()

```ts
abstract reorderSelectOptions(columnId, optionIds): Promise<void>;
```

Reorder select options

###### Parameters

| Parameter | Type |
| ------ | ------ |
| `columnId` | `string` |
| `optionIds` | `string`[] |

###### Returns

`Promise`\<`void`\>

###### Implementation of

[`DatabaseAdapter`](#databaseadapter).[`reorderSelectOptions`](#reorderselectoptions-1)

##### reorderViews()

```ts
abstract reorderViews(tableId, viewIds): Promise<void>;
```

Reorder views

###### Parameters

| Parameter | Type |
| ------ | ------ |
| `tableId` | `string` |
| `viewIds` | `string`[] |

###### Returns

`Promise`\<`void`\>

###### Implementation of

[`DatabaseAdapter`](#databaseadapter).[`reorderViews`](#reorderviews-1)

##### transaction()

```ts
abstract transaction<T>(fn): Promise<T>;
```

Execute operations within a transaction

###### Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-t"></a> `T` |

###### Parameters

| Parameter | Type |
| ------ | ------ |
| `fn` | (`tx`) => `Promise`\<`T`\> |

###### Returns

`Promise`\<`T`\>

###### Implementation of

[`DatabaseAdapter`](#databaseadapter).[`transaction`](#transaction-1)

##### unarchiveRow()

```ts
abstract unarchiveRow(rowId): Promise<void>;
```

Unarchive a row

###### Parameters

| Parameter | Type |
| ------ | ------ |
| `rowId` | `string` |

###### Returns

`Promise`\<`void`\>

###### Implementation of

[`DatabaseAdapter`](#databaseadapter).[`unarchiveRow`](#unarchiverow-1)

##### updateColumn()

```ts
abstract updateColumn(columnId, updates): Promise<Column>;
```

Update a column

###### Parameters

| Parameter | Type |
| ------ | ------ |
| `columnId` | `string` |
| `updates` | [`UpdateColumnInput`](#updatecolumninput) |

###### Returns

`Promise`\<[`Column`](#column)\>

###### Implementation of

[`DatabaseAdapter`](#databaseadapter).[`updateColumn`](#updatecolumn-1)

##### updateRow()

```ts
abstract updateRow(rowId, cells): Promise<Row>;
```

Update row cells

###### Parameters

| Parameter | Type |
| ------ | ------ |
| `rowId` | `string` |
| `cells` | `Record`\<`string`, [`CellValue`](#cellvalue)\> |

###### Returns

`Promise`\<[`Row`](#row)\>

###### Implementation of

[`DatabaseAdapter`](#databaseadapter).[`updateRow`](#updaterow-1)

##### updateSelectOption()

```ts
abstract updateSelectOption(optionId, updates): Promise<SelectOption>;
```

Update a select option

###### Parameters

| Parameter | Type |
| ------ | ------ |
| `optionId` | `string` |
| `updates` | [`UpdateSelectOptionInput`](#updateselectoptioninput) |

###### Returns

`Promise`\<[`SelectOption`](#selectoption)\>

###### Implementation of

[`DatabaseAdapter`](#databaseadapter).[`updateSelectOption`](#updateselectoption-1)

##### updateTable()

```ts
abstract updateTable(tableId, updates): Promise<Table>;
```

Update a table

###### Parameters

| Parameter | Type |
| ------ | ------ |
| `tableId` | `string` |
| `updates` | [`UpdateTableInput`](#updatetableinput) |

###### Returns

`Promise`\<[`Table`](#table)\>

###### Implementation of

[`DatabaseAdapter`](#databaseadapter).[`updateTable`](#updatetable-1)

##### updateView()

```ts
abstract updateView(viewId, updates): Promise<View>;
```

Update a view

###### Parameters

| Parameter | Type |
| ------ | ------ |
| `viewId` | `string` |
| `updates` | [`UpdateViewInput`](#updateviewinput) |

###### Returns

`Promise`\<[`View`](#view)\>

###### Implementation of

[`DatabaseAdapter`](#databaseadapter).[`updateView`](#updateview-1)

***

### FormulaEngine

Formula Engine for evaluating Notion-like formulas against row data.

#### Example

```typescript
const engine = new FormulaEngine();
const result = engine.evaluate(
  'prop("Price") * prop("Quantity")',
  row,
  columns
);
// result = 150 (if Price=10, Quantity=15)
```

#### Constructors

##### Constructor

```ts
new FormulaEngine(options?): FormulaEngine;
```

Create a new FormulaEngine

###### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `options?` | [`FormulaEngineOptions`](#formulaengineoptions) | Configuration options |

###### Returns

[`FormulaEngine`](#formulaengine)

#### Methods

##### addFunctions()

```ts
addFunctions(functions): void;
```

Add custom functions to the engine

###### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `functions` | `Record`\<`string`, (...`args`) => [`FormulaValue`](#formulavalue)\> | Record of function name to implementation |

###### Returns

`void`

##### clearCache()

```ts
clearCache(): void;
```

Clear the AST cache

###### Returns

`void`

##### evaluate()

```ts
evaluate(
   formula, 
   row, 
   columns
): CellValue;
```

Evaluate a formula against row data

###### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `formula` | `string` | The formula string to evaluate |
| `row` | [`Row`](#row) | The row data containing cell values |
| `columns` | [`Column`](#column)[] | The column definitions for the table |

###### Returns

[`CellValue`](#cellvalue)

The computed value, or null on error

###### Example

```typescript
// Simple arithmetic with property references
engine.evaluate('prop("Price") * prop("Quantity")', row, columns);

// String concatenation
engine.evaluate('concat(prop("First Name"), " ", prop("Last Name"))', row, columns);

// Conditional logic
engine.evaluate('if(prop("Status") == "Complete", "Done", "In Progress")', row, columns);
```

##### evaluateWithResult()

```ts
evaluateWithResult(
   formula, 
   row, 
   columns
): FormulaResult;
```

Evaluate a formula and return both the result and any error

###### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `formula` | `string` | The formula string to evaluate |
| `row` | [`Row`](#row) | The row data containing cell values |
| `columns` | [`Column`](#column)[] | The column definitions for the table |

###### Returns

[`FormulaResult`](#formularesult)

Object containing the value and optional error message

##### getAST()

```ts
getAST(formula): ASTNode;
```

Get the AST for a formula (for debugging/introspection)

###### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `formula` | `string` | The formula string to parse |

###### Returns

[`ASTNode`](#astnode)

The parsed AST

##### validate()

```ts
validate(formula): object;
```

Validate a formula without evaluating it

###### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `formula` | `string` | The formula string to validate |

###### Returns

`object`

Object with isValid flag and optional error message

| Name | Type |
| ------ | ------ |
| `error?` | `string` |
| `isValid` | `boolean` |

***

### FormulaEvaluationError

Error thrown during formula evaluation

#### Extends

- `Error`

#### Constructors

##### Constructor

```ts
new FormulaEvaluationError(message, cause?): FormulaEvaluationError;
```

###### Parameters

| Parameter | Type |
| ------ | ------ |
| `message` | `string` |
| `cause?` | `Error` |

###### Returns

[`FormulaEvaluationError`](#formulaevaluationerror)

###### Overrides

`Error.constructor`

#### Properties

##### cause?

```ts
cause?: Error;
```

###### Overrides

`Error.cause`

***

### FormulaParseError

Error thrown when parsing fails

#### Extends

- `Error`

#### Constructors

##### Constructor

```ts
new FormulaParseError(message, position): FormulaParseError;
```

###### Parameters

| Parameter | Type |
| ------ | ------ |
| `message` | `string` |
| `position` | `number` |

###### Returns

[`FormulaParseError`](#formulaparseerror)

###### Overrides

`Error.constructor`

#### Properties

##### position

```ts
position: number;
```

***

### FormulaParser

Parses formula strings into an AST using recursive descent parsing

#### Constructors

##### Constructor

```ts
new FormulaParser(): FormulaParser;
```

###### Returns

[`FormulaParser`](#formulaparser)

#### Methods

##### parse()

```ts
parse(formula): ASTNode;
```

Parse a formula string into an AST

###### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `formula` | `string` | The formula string to parse |

###### Returns

[`ASTNode`](#astnode)

The root AST node

###### Throws

FormulaParseError if parsing fails

***

### NoopFileAdapter

No-op file adapter for when file columns are not needed

#### Implements

- [`FileStorageAdapter`](#filestorageadapter)

#### Constructors

##### Constructor

```ts
new NoopFileAdapter(): NoopFileAdapter;
```

###### Returns

[`NoopFileAdapter`](#noopfileadapter)

#### Methods

##### delete()

```ts
delete(): Promise<void>;
```

Delete a file by its ID

###### Returns

`Promise`\<`void`\>

###### Implementation of

[`FileStorageAdapter`](#filestorageadapter).[`delete`](#delete-1)

##### getUrl()

```ts
getUrl(): Promise<string>;
```

Get a URL for accessing the file (may be signed/temporary)

###### Returns

`Promise`\<`string`\>

###### Implementation of

[`FileStorageAdapter`](#filestorageadapter).[`getUrl`](#geturl-1)

##### upload()

```ts
upload(): Promise<UploadedFile>;
```

Upload a file and return a reference

###### Returns

`Promise`\<[`UploadedFile`](#uploadedfile)\>

###### Implementation of

[`FileStorageAdapter`](#filestorageadapter).[`upload`](#upload-1)

***

### RollupEngine

RollupEngine calculates rollup values for a row based on its related rows
and the configured aggregation type.

#### Constructors

##### Constructor

```ts
new RollupEngine(): RollupEngine;
```

###### Returns

[`RollupEngine`](#rollupengine)

#### Methods

##### calculate()

```ts
calculate(
   config, 
   relatedRows, 
   targetColumn
): RollupResult;
```

Calculate rollup value for a row

###### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `config` | [`RollupColumnConfig`](#rollupcolumnconfig) | The rollup column configuration |
| `relatedRows` | [`Row`](#row)[] | Array of related rows (already fetched via getRelatedRows) |
| `targetColumn` | [`Column`](#column) | The column to aggregate from related rows |

###### Returns

[`RollupResult`](#rollupresult)

The aggregated value based on the aggregation type

###### Example

```typescript
const engine = new RollupEngine();
const result = engine.calculate(
  { relationColumnId: 'rel1', targetColumnId: 'price', aggregation: 'sum' },
  relatedRows,
  priceColumn
);
```

## Interfaces

### BoardViewConfig

#### Properties

| Property | Type |
| ------ | ------ |
| <a id="property-cardorder"></a> `cardOrder?` | `Record`\<`string`, `string`[]\> |
| <a id="property-cardproperties"></a> `cardProperties?` | `string`[] |
| <a id="property-collapsedgroups"></a> `collapsedGroups?` | `string`[] |
| <a id="property-groupbycolumnid"></a> `groupByColumnId` | `string` |
| <a id="property-groupsortorder"></a> `groupSortOrder?` | `Record`\<`string`, `"manual"` \| `"date"` \| `"alphabetical"`\> |
| <a id="property-hiddengroups"></a> `hiddenGroups?` | `string`[] |
| <a id="property-showemptygroups"></a> `showEmptyGroups?` | `boolean` |

***

### BorderConfig

#### Properties

| Property | Type | Description |
| ------ | ------ | ------ |
| <a id="property-bordercolor"></a> `borderColor?` | `string` | Custom border color. Default: 'var(--dt-border-color)' |
| <a id="property-showouterborder"></a> `showOuterBorder?` | `boolean` | Show outer table border. Default: true |
| <a id="property-style"></a> `style?` | [`BorderStyle`](#borderstyle) | Which internal borders to show. Default: 'both' |

***

### CalendarViewConfig

#### Properties

| Property | Type |
| ------ | ------ |
| <a id="property-datecolumnid"></a> `dateColumnId` | `string` |
| <a id="property-enddatecolumnid"></a> `endDateColumnId?` | `string` |

***

### Column

#### Properties

| Property | Type |
| ------ | ------ |
| <a id="property-alignment"></a> `alignment?` | [`TextAlignment`](#textalignment) |
| <a id="property-config"></a> `config?` | [`ColumnConfig`](#columnconfig) |
| <a id="property-createdat"></a> `createdAt` | `Date` |
| <a id="property-id"></a> `id` | `string` |
| <a id="property-isprimary"></a> `isPrimary` | `boolean` |
| <a id="property-name"></a> `name` | `string` |
| <a id="property-position"></a> `position` | `number` |
| <a id="property-tableid"></a> `tableId` | `string` |
| <a id="property-type"></a> `type` | [`ColumnType`](#columntype) |
| <a id="property-width"></a> `width` | `number` |

***

### CreateColumnInput

#### Properties

| Property | Type |
| ------ | ------ |
| <a id="property-config-1"></a> `config?` | [`ColumnConfig`](#columnconfig) |
| <a id="property-isprimary-1"></a> `isPrimary?` | `boolean` |
| <a id="property-name-1"></a> `name` | `string` |
| <a id="property-position-1"></a> `position?` | `number` |
| <a id="property-tableid-1"></a> `tableId` | `string` |
| <a id="property-type-1"></a> `type` | [`ColumnType`](#columntype) |
| <a id="property-width-1"></a> `width?` | `number` |

***

### CreatedTimeColumnConfig

#### Properties

| Property | Type |
| ------ | ------ |
| <a id="property-dateformat"></a> `dateFormat?` | `string` |
| <a id="property-includetime"></a> `includeTime?` | `boolean` |
| <a id="property-timezone"></a> `timezone?` | `string` |

***

### CreateFileRefInput

#### Properties

| Property | Type |
| ------ | ------ |
| <a id="property-columnid-1"></a> `columnId` | `string` |
| <a id="property-fileid"></a> `fileId` | `string` |
| <a id="property-fileurl"></a> `fileUrl` | `string` |
| <a id="property-metadata"></a> `metadata?` | `Record`\<`string`, `unknown`\> |
| <a id="property-mimetype"></a> `mimeType` | `string` |
| <a id="property-originalname"></a> `originalName` | `string` |
| <a id="property-position-2"></a> `position?` | `number` |
| <a id="property-rowid"></a> `rowId` | `string` |
| <a id="property-sizebytes"></a> `sizeBytes?` | `number` |

***

### CreateRelationInput

#### Properties

| Property | Type |
| ------ | ------ |
| <a id="property-sourcecolumnid"></a> `sourceColumnId` | `string` |
| <a id="property-sourcerowid"></a> `sourceRowId` | `string` |
| <a id="property-targetrowid"></a> `targetRowId` | `string` |

***

### CreateRowInput

#### Properties

| Property | Type |
| ------ | ------ |
| <a id="property-cells"></a> `cells?` | `Record`\<`string`, [`CellValue`](#cellvalue)\> |
| <a id="property-parentrowid"></a> `parentRowId?` | `string` |
| <a id="property-tableid-2"></a> `tableId` | `string` |

***

### CreateSelectOptionInput

#### Properties

| Property | Type |
| ------ | ------ |
| <a id="property-color"></a> `color?` | `string` |
| <a id="property-columnid-2"></a> `columnId` | `string` |
| <a id="property-name-2"></a> `name` | `string` |
| <a id="property-position-3"></a> `position?` | `number` |

***

### CreateTableInput

#### Properties

| Property | Type |
| ------ | ------ |
| <a id="property-description"></a> `description?` | `string` |
| <a id="property-icon"></a> `icon?` | `string` |
| <a id="property-name-3"></a> `name` | `string` |
| <a id="property-workspaceid"></a> `workspaceId` | `string` |

***

### CreateViewInput

#### Properties

| Property | Type |
| ------ | ------ |
| <a id="property-config-2"></a> `config?` | [`ViewConfig`](#viewconfig) |
| <a id="property-isdefault"></a> `isDefault?` | `boolean` |
| <a id="property-name-4"></a> `name` | `string` |
| <a id="property-position-4"></a> `position?` | `number` |
| <a id="property-tableid-3"></a> `tableId` | `string` |
| <a id="property-type-2"></a> `type` | [`ViewType`](#viewtype) |

***

### DatabaseAdapter

#### Methods

##### addFileReference()

```ts
addFileReference(input): Promise<FileReference>;
```

Add a file reference to a cell

###### Parameters

| Parameter | Type |
| ------ | ------ |
| `input` | [`CreateFileRefInput`](#createfilerefinput) |

###### Returns

`Promise`\<[`FileReference`](#filereference)\>

##### archiveRow()

```ts
archiveRow(rowId): Promise<void>;
```

Archive a row (soft delete)

###### Parameters

| Parameter | Type |
| ------ | ------ |
| `rowId` | `string` |

###### Returns

`Promise`\<`void`\>

##### bulkArchiveRows()

```ts
bulkArchiveRows(rowIds): Promise<void>;
```

Bulk archive rows

###### Parameters

| Parameter | Type |
| ------ | ------ |
| `rowIds` | `string`[] |

###### Returns

`Promise`\<`void`\>

##### bulkCreateRows()

```ts
bulkCreateRows(inputs): Promise<Row[]>;
```

Bulk create rows

###### Parameters

| Parameter | Type |
| ------ | ------ |
| `inputs` | [`CreateRowInput`](#createrowinput)[] |

###### Returns

`Promise`\<[`Row`](#row)[]\>

##### bulkDeleteRows()

```ts
bulkDeleteRows(rowIds): Promise<void>;
```

Bulk delete rows

###### Parameters

| Parameter | Type |
| ------ | ------ |
| `rowIds` | `string`[] |

###### Returns

`Promise`\<`void`\>

##### createColumn()

```ts
createColumn(input): Promise<Column>;
```

Create a new column

###### Parameters

| Parameter | Type |
| ------ | ------ |
| `input` | [`CreateColumnInput`](#createcolumninput) |

###### Returns

`Promise`\<[`Column`](#column)\>

##### createRelation()

```ts
createRelation(input): Promise<void>;
```

Create a relation between rows

###### Parameters

| Parameter | Type |
| ------ | ------ |
| `input` | [`CreateRelationInput`](#createrelationinput) |

###### Returns

`Promise`\<`void`\>

##### createRow()

```ts
createRow(input): Promise<Row>;
```

Create a new row

###### Parameters

| Parameter | Type |
| ------ | ------ |
| `input` | [`CreateRowInput`](#createrowinput) |

###### Returns

`Promise`\<[`Row`](#row)\>

##### createSelectOption()

```ts
createSelectOption(input): Promise<SelectOption>;
```

Create a select option

###### Parameters

| Parameter | Type |
| ------ | ------ |
| `input` | [`CreateSelectOptionInput`](#createselectoptioninput) |

###### Returns

`Promise`\<[`SelectOption`](#selectoption)\>

##### createTable()

```ts
createTable(input): Promise<Table>;
```

Create a new table

###### Parameters

| Parameter | Type |
| ------ | ------ |
| `input` | [`CreateTableInput`](#createtableinput) |

###### Returns

`Promise`\<[`Table`](#table)\>

##### createView()

```ts
createView(input): Promise<View>;
```

Create a new view

###### Parameters

| Parameter | Type |
| ------ | ------ |
| `input` | [`CreateViewInput`](#createviewinput) |

###### Returns

`Promise`\<[`View`](#view)\>

##### deleteColumn()

```ts
deleteColumn(columnId): Promise<void>;
```

Delete a column

###### Parameters

| Parameter | Type |
| ------ | ------ |
| `columnId` | `string` |

###### Returns

`Promise`\<`void`\>

##### deleteRelation()

```ts
deleteRelation(
   sourceRowId, 
   columnId, 
   targetRowId
): Promise<void>;
```

Delete a relation

###### Parameters

| Parameter | Type |
| ------ | ------ |
| `sourceRowId` | `string` |
| `columnId` | `string` |
| `targetRowId` | `string` |

###### Returns

`Promise`\<`void`\>

##### deleteRow()

```ts
deleteRow(rowId): Promise<void>;
```

Delete a row permanently

###### Parameters

| Parameter | Type |
| ------ | ------ |
| `rowId` | `string` |

###### Returns

`Promise`\<`void`\>

##### deleteSelectOption()

```ts
deleteSelectOption(optionId): Promise<void>;
```

Delete a select option

###### Parameters

| Parameter | Type |
| ------ | ------ |
| `optionId` | `string` |

###### Returns

`Promise`\<`void`\>

##### deleteTable()

```ts
deleteTable(tableId): Promise<void>;
```

Delete a table and all its data

###### Parameters

| Parameter | Type |
| ------ | ------ |
| `tableId` | `string` |

###### Returns

`Promise`\<`void`\>

##### deleteView()

```ts
deleteView(viewId): Promise<void>;
```

Delete a view

###### Parameters

| Parameter | Type |
| ------ | ------ |
| `viewId` | `string` |

###### Returns

`Promise`\<`void`\>

##### getColumn()

```ts
getColumn(columnId): Promise<Column | null>;
```

Get a column by ID

###### Parameters

| Parameter | Type |
| ------ | ------ |
| `columnId` | `string` |

###### Returns

`Promise`\<[`Column`](#column) \| `null`\>

##### getColumns()

```ts
getColumns(tableId): Promise<Column[]>;
```

Get all columns for a table

###### Parameters

| Parameter | Type |
| ------ | ------ |
| `tableId` | `string` |

###### Returns

`Promise`\<[`Column`](#column)[]\>

##### getFileReferences()

```ts
getFileReferences(rowId, columnId): Promise<FileReference[]>;
```

Get all file references for a cell

###### Parameters

| Parameter | Type |
| ------ | ------ |
| `rowId` | `string` |
| `columnId` | `string` |

###### Returns

`Promise`\<[`FileReference`](#filereference)[]\>

##### getRelatedRows()

```ts
getRelatedRows(rowId, columnId): Promise<Row[]>;
```

Get all related rows for a row/column

###### Parameters

| Parameter | Type |
| ------ | ------ |
| `rowId` | `string` |
| `columnId` | `string` |

###### Returns

`Promise`\<[`Row`](#row)[]\>

##### getRelationsForRow()

```ts
getRelationsForRow(rowId): Promise<object[]>;
```

Get all relations for a row

###### Parameters

| Parameter | Type |
| ------ | ------ |
| `rowId` | `string` |

###### Returns

`Promise`\<`object`[]\>

##### getRow()

```ts
getRow(rowId): Promise<Row | null>;
```

Get a row by ID

###### Parameters

| Parameter | Type |
| ------ | ------ |
| `rowId` | `string` |

###### Returns

`Promise`\<[`Row`](#row) \| `null`\>

##### getRows()

```ts
getRows(tableId, query?): Promise<QueryResult<Row>>;
```

Get rows with filtering, sorting, and pagination

###### Parameters

| Parameter | Type |
| ------ | ------ |
| `tableId` | `string` |
| `query?` | [`QueryOptions`](#queryoptions) |

###### Returns

`Promise`\<[`QueryResult`](#queryresult)\<[`Row`](#row)\>\>

##### getSelectOptions()

```ts
getSelectOptions(columnId): Promise<SelectOption[]>;
```

Get all options for a column

###### Parameters

| Parameter | Type |
| ------ | ------ |
| `columnId` | `string` |

###### Returns

`Promise`\<[`SelectOption`](#selectoption)[]\>

##### getTable()

```ts
getTable(tableId): Promise<Table | null>;
```

Get a table by ID

###### Parameters

| Parameter | Type |
| ------ | ------ |
| `tableId` | `string` |

###### Returns

`Promise`\<[`Table`](#table) \| `null`\>

##### getView()

```ts
getView(viewId): Promise<View | null>;
```

Get a view by ID

###### Parameters

| Parameter | Type |
| ------ | ------ |
| `viewId` | `string` |

###### Returns

`Promise`\<[`View`](#view) \| `null`\>

##### getViews()

```ts
getViews(tableId): Promise<View[]>;
```

Get all views for a table

###### Parameters

| Parameter | Type |
| ------ | ------ |
| `tableId` | `string` |

###### Returns

`Promise`\<[`View`](#view)[]\>

##### listTables()

```ts
listTables(workspaceId): Promise<Table[]>;
```

List all tables in a workspace

###### Parameters

| Parameter | Type |
| ------ | ------ |
| `workspaceId` | `string` |

###### Returns

`Promise`\<[`Table`](#table)[]\>

##### removeFileReference()

```ts
removeFileReference(fileRefId): Promise<void>;
```

Remove a file reference

###### Parameters

| Parameter | Type |
| ------ | ------ |
| `fileRefId` | `string` |

###### Returns

`Promise`\<`void`\>

##### reorderColumns()

```ts
reorderColumns(tableId, columnIds): Promise<void>;
```

Reorder columns

###### Parameters

| Parameter | Type |
| ------ | ------ |
| `tableId` | `string` |
| `columnIds` | `string`[] |

###### Returns

`Promise`\<`void`\>

##### reorderFileReferences()

```ts
reorderFileReferences(
   rowId, 
   columnId, 
   fileRefIds
): Promise<void>;
```

Reorder file references

###### Parameters

| Parameter | Type |
| ------ | ------ |
| `rowId` | `string` |
| `columnId` | `string` |
| `fileRefIds` | `string`[] |

###### Returns

`Promise`\<`void`\>

##### reorderSelectOptions()

```ts
reorderSelectOptions(columnId, optionIds): Promise<void>;
```

Reorder select options

###### Parameters

| Parameter | Type |
| ------ | ------ |
| `columnId` | `string` |
| `optionIds` | `string`[] |

###### Returns

`Promise`\<`void`\>

##### reorderViews()

```ts
reorderViews(tableId, viewIds): Promise<void>;
```

Reorder views

###### Parameters

| Parameter | Type |
| ------ | ------ |
| `tableId` | `string` |
| `viewIds` | `string`[] |

###### Returns

`Promise`\<`void`\>

##### transaction()

```ts
transaction<T>(fn): Promise<T>;
```

Execute operations within a transaction

###### Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-t-1"></a> `T` |

###### Parameters

| Parameter | Type |
| ------ | ------ |
| `fn` | (`tx`) => `Promise`\<`T`\> |

###### Returns

`Promise`\<`T`\>

##### unarchiveRow()

```ts
unarchiveRow(rowId): Promise<void>;
```

Unarchive a row

###### Parameters

| Parameter | Type |
| ------ | ------ |
| `rowId` | `string` |

###### Returns

`Promise`\<`void`\>

##### updateColumn()

```ts
updateColumn(columnId, updates): Promise<Column>;
```

Update a column

###### Parameters

| Parameter | Type |
| ------ | ------ |
| `columnId` | `string` |
| `updates` | [`UpdateColumnInput`](#updatecolumninput) |

###### Returns

`Promise`\<[`Column`](#column)\>

##### updateRow()

```ts
updateRow(rowId, cells): Promise<Row>;
```

Update row cells

###### Parameters

| Parameter | Type |
| ------ | ------ |
| `rowId` | `string` |
| `cells` | `Record`\<`string`, [`CellValue`](#cellvalue)\> |

###### Returns

`Promise`\<[`Row`](#row)\>

##### updateSelectOption()

```ts
updateSelectOption(optionId, updates): Promise<SelectOption>;
```

Update a select option

###### Parameters

| Parameter | Type |
| ------ | ------ |
| `optionId` | `string` |
| `updates` | [`UpdateSelectOptionInput`](#updateselectoptioninput) |

###### Returns

`Promise`\<[`SelectOption`](#selectoption)\>

##### updateTable()

```ts
updateTable(tableId, updates): Promise<Table>;
```

Update a table

###### Parameters

| Parameter | Type |
| ------ | ------ |
| `tableId` | `string` |
| `updates` | [`UpdateTableInput`](#updatetableinput) |

###### Returns

`Promise`\<[`Table`](#table)\>

##### updateView()

```ts
updateView(viewId, updates): Promise<View>;
```

Update a view

###### Parameters

| Parameter | Type |
| ------ | ------ |
| `viewId` | `string` |
| `updates` | [`UpdateViewInput`](#updateviewinput) |

###### Returns

`Promise`\<[`View`](#view)\>

***

### DateColumnConfig

#### Properties

| Property | Type |
| ------ | ------ |
| <a id="property-dateformat-1"></a> `dateFormat?` | `string` |
| <a id="property-includetime-1"></a> `includeTime?` | `boolean` |
| <a id="property-timezone-1"></a> `timezone?` | `string` |

***

### FileColumnConfig

#### Properties

| Property | Type |
| ------ | ------ |
| <a id="property-allowedtypes"></a> `allowedTypes?` | `string`[] |
| <a id="property-maxfiles"></a> `maxFiles?` | `number` |
| <a id="property-maxsizebytes"></a> `maxSizeBytes?` | `number` |

***

### FileMetadata

#### Properties

| Property | Type | Description |
| ------ | ------ | ------ |
| <a id="property-createdat-1"></a> `createdAt` | `Date` | Creation timestamp |
| <a id="property-custom"></a> `custom?` | `Record`\<`string`, `unknown`\> | Custom metadata |
| <a id="property-id-1"></a> `id` | `string` | File ID |
| <a id="property-mimetype-1"></a> `mimeType` | `string` | MIME type |
| <a id="property-processingstatus"></a> `processingStatus?` | `"completed"` \| `"failed"` \| `"pending"` \| `"processing"` | Processing status (for async processing like OCR) |
| <a id="property-sizebytes-1"></a> `sizeBytes` | `number` | File size in bytes |
| <a id="property-updatedat"></a> `updatedAt?` | `Date` | Last modified timestamp |

***

### FileReference

#### Properties

| Property | Type |
| ------ | ------ |
| <a id="property-columnid-3"></a> `columnId` | `string` |
| <a id="property-fileid-1"></a> `fileId` | `string` |
| <a id="property-fileurl-1"></a> `fileUrl` | `string` |
| <a id="property-id-2"></a> `id` | `string` |
| <a id="property-metadata-1"></a> `metadata?` | `Record`\<`string`, `unknown`\> |
| <a id="property-mimetype-2"></a> `mimeType` | `string` |
| <a id="property-originalname-1"></a> `originalName` | `string` |
| <a id="property-position-5"></a> `position` | `number` |
| <a id="property-rowid-1"></a> `rowId` | `string` |
| <a id="property-sizebytes-2"></a> `sizeBytes?` | `number` |

***

### FileStorageAdapter

File Storage Adapter Interface

This interface defines the contract for file storage adapters.
Implementations can target different storage providers (Storage Brain, S3, Cloudinary, etc.)

#### Methods

##### delete()

```ts
delete(fileId): Promise<void>;
```

Delete a file by its ID

###### Parameters

| Parameter | Type |
| ------ | ------ |
| `fileId` | `string` |

###### Returns

`Promise`\<`void`\>

##### getMetadata()?

```ts
getMetadata?(fileId): Promise<FileMetadata>;
```

Get file metadata (optional - not all providers support this)

###### Parameters

| Parameter | Type |
| ------ | ------ |
| `fileId` | `string` |

###### Returns

`Promise`\<[`FileMetadata`](#filemetadata)\>

##### getUrl()

```ts
getUrl(fileId): Promise<string>;
```

Get a URL for accessing the file (may be signed/temporary)

###### Parameters

| Parameter | Type |
| ------ | ------ |
| `fileId` | `string` |

###### Returns

`Promise`\<`string`\>

##### upload()

```ts
upload(file, options?): Promise<UploadedFile>;
```

Upload a file and return a reference

###### Parameters

| Parameter | Type |
| ------ | ------ |
| `file` | `File` \| `Blob` |
| `options?` | [`FileUploadOptions`](#fileuploadoptions) |

###### Returns

`Promise`\<[`UploadedFile`](#uploadedfile)\>

***

### FileUploadOptions

#### Properties

| Property | Type | Description |
| ------ | ------ | ------ |
| <a id="property-context"></a> `context?` | `string` | Context for processing (e.g., 'invoice' for OCR) |
| <a id="property-filename"></a> `fileName?` | `string` | Override the filename |
| <a id="property-metadata-2"></a> `metadata?` | `Record`\<`string`, `string`\> | Custom metadata to attach |
| <a id="property-onprogress"></a> `onProgress?` | (`percent`) => `void` | Progress callback (0-100) |
| <a id="property-signal"></a> `signal?` | `AbortSignal` | Abort signal for cancellation |

***

### FooterConfig

#### Properties

| Property | Type |
| ------ | ------ |
| <a id="property-calculations"></a> `calculations` | `Record`\<`string`, [`FooterCalculationType`](#footercalculationtype)\> |

***

### FormulaColumnConfig

#### Properties

| Property | Type |
| ------ | ------ |
| <a id="property-formula"></a> `formula` | `string` |
| <a id="property-resulttype"></a> `resultType` | `"number"` \| `"boolean"` \| `"text"` \| `"date"` |

***

### FormulaEngineOptions

Options for the FormulaEngine

#### Properties

| Property | Type | Description |
| ------ | ------ | ------ |
| <a id="property-customfunctions"></a> `customFunctions?` | `Record`\<`string`, (...`args`) => [`FormulaValue`](#formulavalue)\> | Custom functions to add to the engine |
| <a id="property-maxdepth"></a> `maxDepth?` | `number` | Maximum evaluation depth (to prevent infinite recursion) |
| <a id="property-throwonerror"></a> `throwOnError?` | `boolean` | Whether to throw errors or return null on evaluation failure |

***

### FormulaResult

Result of formula evaluation

#### Properties

| Property | Type | Description |
| ------ | ------ | ------ |
| <a id="property-error"></a> `error?` | `string` | Error message if evaluation failed |
| <a id="property-value"></a> `value` | [`CellValue`](#cellvalue) | The computed value, or null on error |

***

### FunctionDefinition

Function metadata

#### Properties

| Property | Type | Description |
| ------ | ------ | ------ |
| <a id="property-description-1"></a> `description` | `string` | Function description |
| <a id="property-fn"></a> `fn` | [`FormulaFunction`](#formulafunction) | Function implementation |
| <a id="property-maxargs"></a> `maxArgs?` | `number` | Maximum number of arguments (undefined = unlimited) |
| <a id="property-minargs"></a> `minArgs?` | `number` | Minimum number of arguments |

***

### GalleryViewConfig

#### Properties

| Property | Type |
| ------ | ------ |
| <a id="property-cardproperties-1"></a> `cardProperties?` | `string`[] |
| <a id="property-cardsize"></a> `cardSize?` | `"medium"` \| `"small"` \| `"large"` |
| <a id="property-covercolumnid"></a> `coverColumnId?` | `string` |

***

### GroupConfig

#### Properties

| Property | Type |
| ------ | ------ |
| <a id="property-collapsedgroups-1"></a> `collapsedGroups?` | `string`[] |
| <a id="property-columnid-4"></a> `columnId` | `string` |
| <a id="property-direction"></a> `direction?` | `"asc"` \| `"desc"` |
| <a id="property-hideemptygroups"></a> `hideEmptyGroups?` | `boolean` |

***

### LastEditedTimeColumnConfig

#### Properties

| Property | Type |
| ------ | ------ |
| <a id="property-dateformat-2"></a> `dateFormat?` | `string` |
| <a id="property-includetime-2"></a> `includeTime?` | `boolean` |
| <a id="property-timezone-2"></a> `timezone?` | `string` |

***

### ListViewConfig

#### Properties

| Property | Type |
| ------ | ------ |
| <a id="property-indentcolumnid"></a> `indentColumnId?` | `string` |
| <a id="property-showcheckboxes"></a> `showCheckboxes?` | `boolean` |

***

### MultiSelectColumnConfig

#### Properties

| Property | Type |
| ------ | ------ |
| <a id="property-maxselections"></a> `maxSelections?` | `number` |

***

### NumberColumnConfig

#### Properties

| Property | Type |
| ------ | ------ |
| <a id="property-currencycode"></a> `currencyCode?` | `string` |
| <a id="property-format"></a> `format` | `"number"` \| `"currency"` \| `"percent"` |
| <a id="property-max"></a> `max?` | `number` |
| <a id="property-min"></a> `min?` | `number` |
| <a id="property-precision"></a> `precision?` | `number` |

***

### QueryFilter

#### Properties

| Property | Type |
| ------ | ------ |
| <a id="property-columnid-5"></a> `columnId` | `string` |
| <a id="property-operator"></a> `operator` | [`FilterOperator`](#filteroperator) |
| <a id="property-value-1"></a> `value` | [`CellValue`](#cellvalue) |

***

### QueryOptions

#### Properties

| Property | Type |
| ------ | ------ |
| <a id="property-cursor"></a> `cursor?` | `string` |
| <a id="property-filters"></a> `filters?` | [`QueryFilter`](#queryfilter)[] |
| <a id="property-include"></a> `include?` | [`IncludeOption`](#includeoption)[] |
| <a id="property-includearchived"></a> `includeArchived?` | `boolean` |
| <a id="property-includesubitems"></a> `includeSubItems?` | `boolean` |
| <a id="property-limit"></a> `limit?` | `number` |
| <a id="property-offset"></a> `offset?` | `number` |
| <a id="property-parentrowid-1"></a> `parentRowId?` | `string` \| `null` |
| <a id="property-sorts"></a> `sorts?` | [`QuerySort`](#querysort)[] |

***

### QueryResult

#### Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-t-2"></a> `T` |

#### Properties

| Property | Type |
| ------ | ------ |
| <a id="property-cursor-1"></a> `cursor?` | `string` |
| <a id="property-hasmore"></a> `hasMore` | `boolean` |
| <a id="property-items"></a> `items` | `T`[] |
| <a id="property-total"></a> `total` | `number` |

***

### QuerySort

#### Properties

| Property | Type |
| ------ | ------ |
| <a id="property-columnid-6"></a> `columnId` | `string` |
| <a id="property-direction-1"></a> `direction` | `"asc"` \| `"desc"` |

***

### Relation

#### Properties

| Property | Type |
| ------ | ------ |
| <a id="property-createdat-2"></a> `createdAt` | `Date` |
| <a id="property-id-3"></a> `id` | `string` |
| <a id="property-sourcecolumnid-1"></a> `sourceColumnId` | `string` |
| <a id="property-sourcerowid-1"></a> `sourceRowId` | `string` |
| <a id="property-targetrowid-1"></a> `targetRowId` | `string` |

***

### RelationColumnConfig

#### Properties

| Property | Type |
| ------ | ------ |
| <a id="property-bidirectional"></a> `bidirectional?` | `boolean` |
| <a id="property-limittype"></a> `limitType?` | `"single"` \| `"multiple"` |
| <a id="property-reversecolumnid"></a> `reverseColumnId?` | `string` |
| <a id="property-targettableid"></a> `targetTableId` | `string` |

***

### RelationValue

#### Properties

| Property | Type |
| ------ | ------ |
| <a id="property-displayvalue"></a> `displayValue?` | `string` |
| <a id="property-rowid-2"></a> `rowId` | `string` |

***

### RollupColumnConfig

#### Properties

| Property | Type |
| ------ | ------ |
| <a id="property-aggregation"></a> `aggregation` | [`RollupAggregation`](#rollupaggregation) |
| <a id="property-relationcolumnid"></a> `relationColumnId` | `string` |
| <a id="property-targetcolumnid"></a> `targetColumnId` | `string` |

***

### Row

#### Properties

| Property | Type |
| ------ | ------ |
| <a id="property-archived"></a> `archived` | `boolean` |
| <a id="property-cells-1"></a> `cells` | `Record`\<`string`, [`CellValue`](#cellvalue)\> |
| <a id="property-computed"></a> `computed?` | `Record`\<`string`, [`CellValue`](#cellvalue)\> |
| <a id="property-createdat-3"></a> `createdAt` | `Date` |
| <a id="property-id-4"></a> `id` | `string` |
| <a id="property-parentrowid-2"></a> `parentRowId?` | `string` |
| <a id="property-tableid-4"></a> `tableId` | `string` |
| <a id="property-updatedat-1"></a> `updatedAt` | `Date` |

***

### SelectColumnConfig

***

### SelectOption

#### Properties

| Property | Type |
| ------ | ------ |
| <a id="property-color-1"></a> `color?` | `string` |
| <a id="property-columnid-7"></a> `columnId` | `string` |
| <a id="property-id-5"></a> `id` | `string` |
| <a id="property-name-5"></a> `name` | `string` |
| <a id="property-position-6"></a> `position` | `number` |

***

### SubItemsConfig

#### Properties

| Property | Type |
| ------ | ------ |
| <a id="property-collapsedparents"></a> `collapsedParents?` | `string`[] |
| <a id="property-displaymode"></a> `displayMode?` | `"flat"` \| `"nested"` |
| <a id="property-enabled"></a> `enabled` | `boolean` |
| <a id="property-filtermode"></a> `filterMode?` | `"all"` \| `"parents"` \| `"subitems"` |

***

### Table

#### Properties

| Property | Type |
| ------ | ------ |
| <a id="property-createdat-4"></a> `createdAt` | `Date` |
| <a id="property-description-2"></a> `description?` | `string` |
| <a id="property-icon-1"></a> `icon?` | `string` |
| <a id="property-id-6"></a> `id` | `string` |
| <a id="property-migrated"></a> `migrated?` | `boolean` |
| <a id="property-name-6"></a> `name` | `string` |
| <a id="property-updatedat-2"></a> `updatedAt` | `Date` |
| <a id="property-workspaceid-1"></a> `workspaceId` | `string` |

***

### TextColumnConfig

#### Properties

| Property | Type |
| ------ | ------ |
| <a id="property-maxlength"></a> `maxLength?` | `number` |
| <a id="property-placeholder"></a> `placeholder?` | `string` |

***

### TimelineViewConfig

#### Properties

| Property | Type |
| ------ | ------ |
| <a id="property-enddatecolumnid-1"></a> `endDateColumnId?` | `string` |
| <a id="property-groupbycolumnid-1"></a> `groupByColumnId?` | `string` |
| <a id="property-startdatecolumnid"></a> `startDateColumnId` | `string` |

***

### UpdateColumnInput

#### Properties

| Property | Type |
| ------ | ------ |
| <a id="property-alignment-1"></a> `alignment?` | [`TextAlignment`](#textalignment) |
| <a id="property-config-3"></a> `config?` | [`ColumnConfig`](#columnconfig) |
| <a id="property-name-7"></a> `name?` | `string` |
| <a id="property-width-2"></a> `width?` | `number` |

***

### UpdateSelectOptionInput

#### Properties

| Property | Type |
| ------ | ------ |
| <a id="property-color-2"></a> `color?` | `string` |
| <a id="property-name-8"></a> `name?` | `string` |
| <a id="property-position-7"></a> `position?` | `number` |

***

### UpdateTableInput

#### Properties

| Property | Type |
| ------ | ------ |
| <a id="property-description-3"></a> `description?` | `string` |
| <a id="property-icon-2"></a> `icon?` | `string` |
| <a id="property-name-9"></a> `name?` | `string` |

***

### UpdateViewInput

#### Properties

| Property | Type |
| ------ | ------ |
| <a id="property-config-4"></a> `config?` | [`ViewConfig`](#viewconfig) |
| <a id="property-isdefault-1"></a> `isDefault?` | `boolean` |
| <a id="property-name-10"></a> `name?` | `string` |
| <a id="property-type-3"></a> `type?` | [`ViewType`](#viewtype) |

***

### UploadedFile

#### Properties

| Property | Type | Description |
| ------ | ------ | ------ |
| <a id="property-id-7"></a> `id` | `string` | Provider's file ID |
| <a id="property-metadata-3"></a> `metadata?` | `Record`\<`string`, `unknown`\> | Additional metadata (OCR data, thumbnails, etc.) |
| <a id="property-mimetype-3"></a> `mimeType` | `string` | MIME type |
| <a id="property-originalname-2"></a> `originalName` | `string` | Original filename |
| <a id="property-sizebytes-3"></a> `sizeBytes` | `number` | File size in bytes |
| <a id="property-url"></a> `url` | `string` | Access URL |

***

### UrlColumnConfig

#### Properties

| Property | Type |
| ------ | ------ |
| <a id="property-showpreview"></a> `showPreview?` | `boolean` |

***

### View

#### Properties

| Property | Type |
| ------ | ------ |
| <a id="property-config-5"></a> `config` | [`ViewConfig`](#viewconfig) |
| <a id="property-createdat-5"></a> `createdAt` | `Date` |
| <a id="property-id-8"></a> `id` | `string` |
| <a id="property-isdefault-2"></a> `isDefault` | `boolean` |
| <a id="property-name-11"></a> `name` | `string` |
| <a id="property-position-8"></a> `position` | `number` |
| <a id="property-tableid-6"></a> `tableId` | `string` |
| <a id="property-type-4"></a> `type` | [`ViewType`](#viewtype) |
| <a id="property-updatedat-3"></a> `updatedAt` | `Date` |

***

### ViewConfig

#### Properties

| Property | Type |
| ------ | ------ |
| <a id="property-boardconfig"></a> `boardConfig?` | [`BoardViewConfig`](#boardviewconfig) |
| <a id="property-calendarconfig"></a> `calendarConfig?` | [`CalendarViewConfig`](#calendarviewconfig) |
| <a id="property-columnorder"></a> `columnOrder?` | `string`[] |
| <a id="property-filters-1"></a> `filters?` | [`QueryFilter`](#queryfilter)[] |
| <a id="property-footerconfig"></a> `footerConfig?` | [`FooterConfig`](#footerconfig) |
| <a id="property-galleryconfig"></a> `galleryConfig?` | [`GalleryViewConfig`](#galleryviewconfig) |
| <a id="property-groupby"></a> `groupBy?` | `string` |
| <a id="property-groupconfig"></a> `groupConfig?` | [`GroupConfig`](#groupconfig) |
| <a id="property-hiddencolumns"></a> `hiddenColumns?` | `string`[] |
| <a id="property-listconfig"></a> `listConfig?` | [`ListViewConfig`](#listviewconfig) |
| <a id="property-sorts-1"></a> `sorts?` | [`QuerySort`](#querysort)[] |
| <a id="property-subitemsconfig"></a> `subItemsConfig?` | [`SubItemsConfig`](#subitemsconfig) |
| <a id="property-timelineconfig"></a> `timelineConfig?` | [`TimelineViewConfig`](#timelineviewconfig) |

## Type Aliases

### ASTNode

```ts
type ASTNode = 
  | NumberLiteral
  | StringLiteral
  | BooleanLiteral
  | PropertyReference
  | BinaryExpression
  | UnaryExpression
  | FunctionCall
  | ConditionalExpression;
```

Base type for all AST nodes

***

### BinaryOperator

```ts
type BinaryOperator = 
  | "+"
  | "-"
  | "*"
  | "/"
  | "%"
  | "=="
  | "!="
  | ">"
  | "<"
  | ">="
  | "<="
  | "and"
  | "or";
```

Binary operators

***

### BorderStyle

```ts
type BorderStyle = "none" | "rows" | "columns" | "both";
```

***

### CellValue

```ts
type CellValue = 
  | string
  | number
  | boolean
  | Date
  | null
  | string[]
  | FileReference[]
  | RelationValue[];
```

***

### ColumnConfig

```ts
type ColumnConfig = 
  | TextColumnConfig
  | NumberColumnConfig
  | DateColumnConfig
  | SelectColumnConfig
  | MultiSelectColumnConfig
  | UrlColumnConfig
  | FileColumnConfig
  | FormulaColumnConfig
  | RelationColumnConfig
  | RollupColumnConfig
  | CreatedTimeColumnConfig
  | LastEditedTimeColumnConfig;
```

***

### ColumnType

```ts
type ColumnType = 
  | "text"
  | "number"
  | "date"
  | "boolean"
  | "select"
  | "multi_select"
  | "url"
  | "file"
  | "formula"
  | "relation"
  | "rollup"
  | "created_time"
  | "last_edited_time";
```

Core types for @marlinjai/data-table
Notion-like data table component

***

### FilterOperator

```ts
type FilterOperator = 
  | "equals"
  | "notEquals"
  | "contains"
  | "notContains"
  | "startsWith"
  | "endsWith"
  | "greaterThan"
  | "greaterThanOrEquals"
  | "lessThan"
  | "lessThanOrEquals"
  | "isEmpty"
  | "isNotEmpty"
  | "isIn"
  | "isNotIn";
```

***

### FooterCalculationType

```ts
type FooterCalculationType = 
  | "none"
  | "count"
  | "count_values"
  | "count_unique"
  | "count_empty"
  | "count_not_empty"
  | "percent_empty"
  | "percent_not_empty"
  | "sum"
  | "average"
  | "median"
  | "min"
  | "max"
  | "range"
  | "earliest_date"
  | "latest_date"
  | "date_range"
  | "checked"
  | "unchecked"
  | "percent_checked"
  | "percent_unchecked";
```

***

### FormulaFunction

```ts
type FormulaFunction = (...args) => FormulaValue;
```

Function implementation signature

#### Parameters

| Parameter | Type |
| ------ | ------ |
| ...`args` | [`FormulaValue`](#formulavalue)[] |

#### Returns

[`FormulaValue`](#formulavalue)

***

### FormulaValue

```ts
type FormulaValue = string | number | boolean | Date | null | undefined;
```

Function argument type

***

### IncludeOption

```ts
type IncludeOption = "files" | "relations" | "multiSelect";
```

***

### RollupAggregation

```ts
type RollupAggregation = 
  | "count"
  | "sum"
  | "average"
  | "min"
  | "max"
  | "countValues"
  | "countUnique"
  | "countEmpty"
  | "countNotEmpty"
  | "percentEmpty"
  | "percentNotEmpty"
  | "showOriginal"
  | "showUnique";
```

***

### RollupResult

```ts
type RollupResult = number | CellValue[] | null;
```

Result type for rollup calculations

***

### TextAlignment

```ts
type TextAlignment = "left" | "center" | "right";
```

***

### UnaryOperator

```ts
type UnaryOperator = "not" | "-" | "+";
```

Unary operators

***

### ViewType

```ts
type ViewType = "table" | "board" | "calendar" | "gallery" | "timeline" | "list";
```

## Variables

### builtinFunctions

```ts
const builtinFunctions: Record<string, FunctionDefinition>;
```

All built-in formula functions

***

### helpers

```ts
const helpers: object;
```

Export helper functions for use in evaluator

#### Type Declaration

| Name | Type |
| ------ | ------ |
| <a id="property-isempty"></a> `isEmpty()` | (`value`) => `boolean` |
| <a id="property-toboolean"></a> `toBoolean()` | (`value`) => `boolean` |
| <a id="property-todate"></a> `toDate()` | (`value`) => `Date` \| `null` |
| <a id="property-tonumber"></a> `toNumber()` | (`value`) => `number` \| `null` |
| <a id="property-tostring"></a> `toString()` | (`value`) => `string` |

## Functions

### createFormulaEngine()

```ts
function createFormulaEngine(options?): FormulaEngine;
```

Create a default FormulaEngine instance

#### Parameters

| Parameter | Type |
| ------ | ------ |
| `options?` | [`FormulaEngineOptions`](#formulaengineoptions) |

#### Returns

[`FormulaEngine`](#formulaengine)

***

### getFunction()

```ts
function getFunction(name): FunctionDefinition | undefined;
```

Get a function by name

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `name` | `string` | Function name (case-insensitive) |

#### Returns

[`FunctionDefinition`](#functiondefinition) \| `undefined`

Function definition or undefined if not found

***

### getFunctionNames()

```ts
function getFunctionNames(): string[];
```

Get all function names

#### Returns

`string`[]

Array of function names

***

### hasFunction()

```ts
function hasFunction(name): boolean;
```

Check if a function exists

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `name` | `string` | Function name (case-insensitive) |

#### Returns

`boolean`

true if function exists
