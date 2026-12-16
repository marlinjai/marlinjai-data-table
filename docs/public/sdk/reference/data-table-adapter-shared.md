---
title: "@marlinjai/data-table-adapter-shared"
description: "Every export of @marlinjai/data-table-adapter-shared, generated from its source with TypeDoc"
order: 2
type: documentation
tags: [data-table, sdk, reference, generated]
projects: [data-table]
---

# @marlinjai/data-table-adapter-shared

Helpers for adapter authors: identifiers, type mapping, query building and DDL.

## Interfaces

### DDLCapabilities

DDL capability detection for different database providers.

Different databases support different DDL operations. This module
detects what's safe to use on each provider.

#### Properties

| Property | Type |
| ------ | ------ |
| <a id="property-supportsdropcolumn"></a> `supportsDropColumn` | `boolean` |
| <a id="property-supportsexpressionindex"></a> `supportsExpressionIndex` | `boolean` |
| <a id="property-supportsrenamecolumn"></a> `supportsRenameColumn` | `boolean` |
| <a id="property-supportstransactionalddl"></a> `supportsTransactionalDDL` | `boolean` |

***

### SchemaReport

#### Properties

| Property | Type | Description |
| ------ | ------ | ------ |
| <a id="property-isconsistent"></a> `isConsistent` | `boolean` | True if metadata and table are consistent |
| <a id="property-missingintable"></a> `missingInTable` | `string`[] | Columns in metadata but missing from the real table |
| <a id="property-orphansintable"></a> `orphansInTable` | `string`[] | Columns in the real table but not in metadata (orphans) |
| <a id="property-tableid"></a> `tableId` | `string` | - |
| <a id="property-tablename"></a> `tableName` | `string` | - |

***

### WhereClauseResult

#### Properties

| Property | Type |
| ------ | ------ |
| <a id="property-clause"></a> `clause` | `string` |
| <a id="property-nextparamindex"></a> `nextParamIndex` | `number` |
| <a id="property-params"></a> `params` | `unknown`[] |

## Type Aliases

### BatchFileResult

```ts
type BatchFileResult = Map<string, Map<string, FileReference[]>>;
```

Maps rowId -> Map<columnId, values>

***

### BatchRelationResult

```ts
type BatchRelationResult = Map<string, Map<string, RelationValue[]>>;
```

***

### BatchSelectResult

```ts
type BatchSelectResult = Map<string, Map<string, string[]>>;
```

***

### DatabaseProvider

```ts
type DatabaseProvider = "postgresql" | "sqlite";
```

***

### DDLProvider

```ts
type DDLProvider = "postgresql" | "sqlite" | "d1";
```

## Functions

### buildBatchMap()

```ts
function buildBatchMap<T>(results): Map<string, Map<string, T[]>>;
```

Build a batch result map from flat query results.
Generic utility to group results by rowId and columnId.

#### Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-t"></a> `T` |

#### Parameters

| Parameter | Type |
| ------ | ------ |
| `results` | `object`[] |

#### Returns

`Map`\<`string`, `Map`\<`string`, `T`[]\>\>

***

### buildCastExpression()

```ts
function buildCastExpression(
   columnRef, 
   columnType, 
   provider
): string;
```

Returns the SQL CAST expression to use for a column type on the given provider.

#### Parameters

| Parameter | Type |
| ------ | ------ |
| `columnRef` | `string` |
| `columnType` | [`ColumnType`](/data-table/sdk/reference/data-table-core#columntype) |
| `provider` | [`DatabaseProvider`](#databaseprovider) |

#### Returns

`string`

***

### buildOrderBy()

```ts
function buildOrderBy(
   sorts, 
   columns, 
   provider
): string;
```

Builds an ORDER BY clause from sorts for a real table.
Uses CAST expressions for type-aware sorting (e.g., numeric sort for number columns).

#### Parameters

| Parameter | Type |
| ------ | ------ |
| `sorts` | [`QuerySort`](/data-table/sdk/reference/data-table-core#querysort)[] |
| `columns` | `Map`\<`string`, [`Column`](/data-table/sdk/reference/data-table-core#column)\> |
| `provider` | [`DatabaseProvider`](#databaseprovider) |

#### Returns

`string`

***

### buildWhereClause()

```ts
function buildWhereClause(
   filters, 
   columns, 
   provider, 
   startParamIndex?
): WhereClauseResult;
```

Builds a WHERE clause from filters for a real table.
Column IDs are validated, column references use the safe column name directly.

#### Parameters

| Parameter | Type | Default value | Description |
| ------ | ------ | ------ | ------ |
| `filters` | [`QueryFilter`](/data-table/sdk/reference/data-table-core#queryfilter)[] | `undefined` | Array of query filters |
| `columns` | `Map`\<`string`, [`Column`](/data-table/sdk/reference/data-table-core#column)\> | `undefined` | Map of column ID to column metadata (for type-aware casting) |
| `provider` | [`DatabaseProvider`](#databaseprovider) | `undefined` | Database provider for SQL dialect |
| `startParamIndex?` | `number` | `1` | Starting parameter index (default 1) |

#### Returns

[`WhereClauseResult`](#whereclauseresult)

***

### deserializeCell()

```ts
function deserializeCell(raw, type): CellValue;
```

Deserialize a TEXT string from the database to the appropriate JS type.
Returns null for null/undefined values or values that can't be parsed.

#### Parameters

| Parameter | Type |
| ------ | ------ |
| `raw` | `string` \| `null` |
| `type` | [`ColumnType`](/data-table/sdk/reference/data-table-core#columntype) |

#### Returns

[`CellValue`](/data-table/sdk/reference/data-table-core#cellvalue)

***

### detectCapabilities()

```ts
function detectCapabilities(provider): DDLCapabilities;
```

Returns the DDL capabilities for a given database provider.

#### Parameters

| Parameter | Type |
| ------ | ------ |
| `provider` | [`DDLProvider`](#ddlprovider) |

#### Returns

[`DDLCapabilities`](#ddlcapabilities)

***

### generateRepairStatements()

```ts
function generateRepairStatements(report): string[];
```

Generate ALTER TABLE ADD COLUMN statements to repair missing columns.
Returns SQL strings that can be executed to add the missing columns.

#### Parameters

| Parameter | Type |
| ------ | ------ |
| `report` | [`SchemaReport`](#schemareport) |

#### Returns

`string`[]

***

### isComputedType()

```ts
function isComputedType(type): boolean;
```

Returns true if this column type is computed at read time.

#### Parameters

| Parameter | Type |
| ------ | ------ |
| `type` | [`ColumnType`](/data-table/sdk/reference/data-table-core#columntype) |

#### Returns

`boolean`

***

### isJunctionType()

```ts
function isJunctionType(type): boolean;
```

Returns true if this column type uses junction tables for storage.

#### Parameters

| Parameter | Type |
| ------ | ------ |
| `type` | [`ColumnType`](/data-table/sdk/reference/data-table-core#columntype) |

#### Returns

`boolean`

***

### isScalarType()

```ts
function isScalarType(type): boolean;
```

Returns true if this column type should have a real TEXT column in the table.

#### Parameters

| Parameter | Type |
| ------ | ------ |
| `type` | [`ColumnType`](/data-table/sdk/reference/data-table-core#columntype) |

#### Returns

`boolean`

***

### mergeFiles()

```ts
function mergeFiles(rows, files): void;
```

Merge batch-loaded file references into rows.

#### Parameters

| Parameter | Type |
| ------ | ------ |
| `rows` | [`Row`](/data-table/sdk/reference/data-table-core#row)[] |
| `files` | [`BatchFileResult`](#batchfileresult) |

#### Returns

`void`

***

### mergeRelations()

```ts
function mergeRelations(rows, relations): void;
```

Merge batch-loaded relations into rows.

#### Parameters

| Parameter | Type |
| ------ | ------ |
| `rows` | [`Row`](/data-table/sdk/reference/data-table-core#row)[] |
| `relations` | [`BatchRelationResult`](#batchrelationresult) |

#### Returns

`void`

***

### mergeSelections()

```ts
function mergeSelections(rows, selections): void;
```

Merge batch-loaded multi-select values into rows.

#### Parameters

| Parameter | Type |
| ------ | ------ |
| `rows` | [`Row`](/data-table/sdk/reference/data-table-core#row)[] |
| `selections` | [`BatchSelectResult`](#batchselectresult) |

#### Returns

`void`

***

### safeColumnName()

```ts
function safeColumnName(columnId): string;
```

Converts a column ID to a safe SQL column name.
Column IDs prefixed with "col_" are used directly.
UUIDs get "col_" prefix with hyphens removed.

#### Parameters

| Parameter | Type |
| ------ | ------ |
| `columnId` | `string` |

#### Returns

`string`

***

### safeTableName()

```ts
function safeTableName(tableId): string;
```

Converts a table ID to a safe SQL table name.
E.g., "tbl_abc123" stays as-is, UUIDs get "tbl_" prefix with hyphens removed.

#### Parameters

| Parameter | Type |
| ------ | ------ |
| `tableId` | `string` |

#### Returns

`string`

***

### serializeCell()

```ts
function serializeCell(value, type): string | null;
```

Serialize a CellValue to a TEXT string for database storage.
Returns null for null/undefined values.

#### Parameters

| Parameter | Type |
| ------ | ------ |
| `value` | [`CellValue`](/data-table/sdk/reference/data-table-core#cellvalue) |
| `type` | [`ColumnType`](/data-table/sdk/reference/data-table-core#columntype) |

#### Returns

`string` \| `null`

***

### validateIdentifier()

```ts
function validateIdentifier(name): string;
```

Validates that a string is a safe SQL identifier.
Throws if the identifier contains invalid characters.

#### Parameters

| Parameter | Type |
| ------ | ------ |
| `name` | `string` |

#### Returns

`string`

***

### verifySchemaConsistency()

```ts
function verifySchemaConsistency(
   tableId, 
   metadataColumns, 
   actualColumnNames
): SchemaReport;
```

Verify schema consistency between metadata columns and real table columns.

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `tableId` | `string` | The table ID |
| `metadataColumns` | [`Column`](/data-table/sdk/reference/data-table-core#column)[] | Columns from dt_columns metadata |
| `actualColumnNames` | `string`[] | Column names actually present in the real SQL table |

#### Returns

[`SchemaReport`](#schemareport)
