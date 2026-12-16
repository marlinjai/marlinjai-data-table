---
title: "@marlinjai/data-table-adapter-prisma"
description: "Every export of @marlinjai/data-table-adapter-prisma, generated from its source with TypeDoc"
order: 2
type: documentation
tags: [data-table, sdk, reference, generated]
projects: [data-table]
---

# @marlinjai/data-table-adapter-prisma

PostgreSQL DatabaseAdapter through Prisma, storing each table as real columns.

## Classes

### PrismaAdapter

Abstract base class with common utilities

#### Extends

- [`BaseDatabaseAdapter`](/data-table/sdk/reference/data-table-core#abstract-basedatabaseadapter)

#### Constructors

##### Constructor

```ts
new PrismaAdapter(config): PrismaAdapter;
```

###### Parameters

| Parameter | Type |
| ------ | ------ |
| `config` | [`PrismaAdapterConfig`](#prismaadapterconfig) |

###### Returns

[`PrismaAdapter`](#prismaadapter)

###### Overrides

[`BaseDatabaseAdapter`](/data-table/sdk/reference/data-table-core#abstract-basedatabaseadapter).[`constructor`](/data-table/sdk/reference/data-table-core#constructor)

#### Methods

##### addFileReference()

```ts
addFileReference(input): Promise<FileReference>;
```

Add a file reference to a cell

###### Parameters

| Parameter | Type |
| ------ | ------ |
| `input` | [`CreateFileRefInput`](/data-table/sdk/reference/data-table-core#createfilerefinput) |

###### Returns

`Promise`\<[`FileReference`](/data-table/sdk/reference/data-table-core#filereference)\>

###### Overrides

[`BaseDatabaseAdapter`](/data-table/sdk/reference/data-table-core#abstract-basedatabaseadapter).[`addFileReference`](/data-table/sdk/reference/data-table-core#addfilereference)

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

###### Overrides

[`BaseDatabaseAdapter`](/data-table/sdk/reference/data-table-core#abstract-basedatabaseadapter).[`archiveRow`](/data-table/sdk/reference/data-table-core#archiverow)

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

###### Overrides

[`BaseDatabaseAdapter`](/data-table/sdk/reference/data-table-core#abstract-basedatabaseadapter).[`bulkArchiveRows`](/data-table/sdk/reference/data-table-core#bulkarchiverows)

##### bulkCreateRows()

```ts
bulkCreateRows(inputs): Promise<Row[]>;
```

Bulk create rows

###### Parameters

| Parameter | Type |
| ------ | ------ |
| `inputs` | [`CreateRowInput`](/data-table/sdk/reference/data-table-core#createrowinput)[] |

###### Returns

`Promise`\<[`Row`](/data-table/sdk/reference/data-table-core#row)[]\>

###### Overrides

[`BaseDatabaseAdapter`](/data-table/sdk/reference/data-table-core#abstract-basedatabaseadapter).[`bulkCreateRows`](/data-table/sdk/reference/data-table-core#bulkcreaterows)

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

###### Overrides

[`BaseDatabaseAdapter`](/data-table/sdk/reference/data-table-core#abstract-basedatabaseadapter).[`bulkDeleteRows`](/data-table/sdk/reference/data-table-core#bulkdeleterows)

##### createColumn()

```ts
createColumn(input): Promise<Column>;
```

Create a new column

###### Parameters

| Parameter | Type |
| ------ | ------ |
| `input` | [`CreateColumnInput`](/data-table/sdk/reference/data-table-core#createcolumninput) |

###### Returns

`Promise`\<[`Column`](/data-table/sdk/reference/data-table-core#column)\>

###### Overrides

[`BaseDatabaseAdapter`](/data-table/sdk/reference/data-table-core#abstract-basedatabaseadapter).[`createColumn`](/data-table/sdk/reference/data-table-core#createcolumn)

##### createRelation()

```ts
createRelation(input): Promise<void>;
```

Create a relation between rows

###### Parameters

| Parameter | Type |
| ------ | ------ |
| `input` | [`CreateRelationInput`](/data-table/sdk/reference/data-table-core#createrelationinput) |

###### Returns

`Promise`\<`void`\>

###### Overrides

[`BaseDatabaseAdapter`](/data-table/sdk/reference/data-table-core#abstract-basedatabaseadapter).[`createRelation`](/data-table/sdk/reference/data-table-core#createrelation)

##### createRow()

```ts
createRow(input): Promise<Row>;
```

Create a new row

###### Parameters

| Parameter | Type |
| ------ | ------ |
| `input` | [`CreateRowInput`](/data-table/sdk/reference/data-table-core#createrowinput) |

###### Returns

`Promise`\<[`Row`](/data-table/sdk/reference/data-table-core#row)\>

###### Overrides

[`BaseDatabaseAdapter`](/data-table/sdk/reference/data-table-core#abstract-basedatabaseadapter).[`createRow`](/data-table/sdk/reference/data-table-core#createrow)

##### createSelectOption()

```ts
createSelectOption(input): Promise<SelectOption>;
```

Create a select option

###### Parameters

| Parameter | Type |
| ------ | ------ |
| `input` | [`CreateSelectOptionInput`](/data-table/sdk/reference/data-table-core#createselectoptioninput) |

###### Returns

`Promise`\<[`SelectOption`](/data-table/sdk/reference/data-table-core#selectoption)\>

###### Overrides

[`BaseDatabaseAdapter`](/data-table/sdk/reference/data-table-core#abstract-basedatabaseadapter).[`createSelectOption`](/data-table/sdk/reference/data-table-core#createselectoption)

##### createTable()

```ts
createTable(input): Promise<Table>;
```

Create a new table

###### Parameters

| Parameter | Type |
| ------ | ------ |
| `input` | [`CreateTableInput`](/data-table/sdk/reference/data-table-core#createtableinput) |

###### Returns

`Promise`\<[`Table`](/data-table/sdk/reference/data-table-core#table)\>

###### Overrides

[`BaseDatabaseAdapter`](/data-table/sdk/reference/data-table-core#abstract-basedatabaseadapter).[`createTable`](/data-table/sdk/reference/data-table-core#createtable)

##### createView()

```ts
createView(input): Promise<View>;
```

Create a new view

###### Parameters

| Parameter | Type |
| ------ | ------ |
| `input` | [`CreateViewInput`](/data-table/sdk/reference/data-table-core#createviewinput) |

###### Returns

`Promise`\<[`View`](/data-table/sdk/reference/data-table-core#view)\>

###### Overrides

[`BaseDatabaseAdapter`](/data-table/sdk/reference/data-table-core#abstract-basedatabaseadapter).[`createView`](/data-table/sdk/reference/data-table-core#createview)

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

###### Overrides

[`BaseDatabaseAdapter`](/data-table/sdk/reference/data-table-core#abstract-basedatabaseadapter).[`deleteColumn`](/data-table/sdk/reference/data-table-core#deletecolumn)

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

###### Overrides

[`BaseDatabaseAdapter`](/data-table/sdk/reference/data-table-core#abstract-basedatabaseadapter).[`deleteRelation`](/data-table/sdk/reference/data-table-core#deleterelation)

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

###### Overrides

[`BaseDatabaseAdapter`](/data-table/sdk/reference/data-table-core#abstract-basedatabaseadapter).[`deleteRow`](/data-table/sdk/reference/data-table-core#deleterow)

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

###### Overrides

[`BaseDatabaseAdapter`](/data-table/sdk/reference/data-table-core#abstract-basedatabaseadapter).[`deleteSelectOption`](/data-table/sdk/reference/data-table-core#deleteselectoption)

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

###### Overrides

[`BaseDatabaseAdapter`](/data-table/sdk/reference/data-table-core#abstract-basedatabaseadapter).[`deleteTable`](/data-table/sdk/reference/data-table-core#deletetable)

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

###### Overrides

[`BaseDatabaseAdapter`](/data-table/sdk/reference/data-table-core#abstract-basedatabaseadapter).[`deleteView`](/data-table/sdk/reference/data-table-core#deleteview)

##### generateId()

```ts
protected generateId(): string;
```

Generate a unique ID

###### Returns

`string`

###### Inherited from

[`BaseDatabaseAdapter`](/data-table/sdk/reference/data-table-core#abstract-basedatabaseadapter).[`generateId`](/data-table/sdk/reference/data-table-core#generateid)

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

`Promise`\<[`Column`](/data-table/sdk/reference/data-table-core#column) \| `null`\>

###### Overrides

[`BaseDatabaseAdapter`](/data-table/sdk/reference/data-table-core#abstract-basedatabaseadapter).[`getColumn`](/data-table/sdk/reference/data-table-core#getcolumn)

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

`Promise`\<[`Column`](/data-table/sdk/reference/data-table-core#column)[]\>

###### Overrides

[`BaseDatabaseAdapter`](/data-table/sdk/reference/data-table-core#abstract-basedatabaseadapter).[`getColumns`](/data-table/sdk/reference/data-table-core#getcolumns)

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

`Promise`\<[`FileReference`](/data-table/sdk/reference/data-table-core#filereference)[]\>

###### Overrides

[`BaseDatabaseAdapter`](/data-table/sdk/reference/data-table-core#abstract-basedatabaseadapter).[`getFileReferences`](/data-table/sdk/reference/data-table-core#getfilereferences)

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

`Promise`\<[`Row`](/data-table/sdk/reference/data-table-core#row)[]\>

###### Overrides

[`BaseDatabaseAdapter`](/data-table/sdk/reference/data-table-core#abstract-basedatabaseadapter).[`getRelatedRows`](/data-table/sdk/reference/data-table-core#getrelatedrows)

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

###### Overrides

[`BaseDatabaseAdapter`](/data-table/sdk/reference/data-table-core#abstract-basedatabaseadapter).[`getRelationsForRow`](/data-table/sdk/reference/data-table-core#getrelationsforrow)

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

`Promise`\<[`Row`](/data-table/sdk/reference/data-table-core#row) \| `null`\>

###### Overrides

[`BaseDatabaseAdapter`](/data-table/sdk/reference/data-table-core#abstract-basedatabaseadapter).[`getRow`](/data-table/sdk/reference/data-table-core#getrow)

##### getRows()

```ts
getRows(tableId, query?): Promise<QueryResult<Row>>;
```

Get rows with filtering, sorting, and pagination

###### Parameters

| Parameter | Type |
| ------ | ------ |
| `tableId` | `string` |
| `query?` | [`QueryOptions`](/data-table/sdk/reference/data-table-core#queryoptions) |

###### Returns

`Promise`\<[`QueryResult`](/data-table/sdk/reference/data-table-core#queryresult)\<[`Row`](/data-table/sdk/reference/data-table-core#row)\>\>

###### Overrides

[`BaseDatabaseAdapter`](/data-table/sdk/reference/data-table-core#abstract-basedatabaseadapter).[`getRows`](/data-table/sdk/reference/data-table-core#getrows)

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

`Promise`\<[`SelectOption`](/data-table/sdk/reference/data-table-core#selectoption)[]\>

###### Overrides

[`BaseDatabaseAdapter`](/data-table/sdk/reference/data-table-core#abstract-basedatabaseadapter).[`getSelectOptions`](/data-table/sdk/reference/data-table-core#getselectoptions)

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

`Promise`\<[`Table`](/data-table/sdk/reference/data-table-core#table) \| `null`\>

###### Overrides

[`BaseDatabaseAdapter`](/data-table/sdk/reference/data-table-core#abstract-basedatabaseadapter).[`getTable`](/data-table/sdk/reference/data-table-core#gettable)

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

`Promise`\<[`View`](/data-table/sdk/reference/data-table-core#view) \| `null`\>

###### Overrides

[`BaseDatabaseAdapter`](/data-table/sdk/reference/data-table-core#abstract-basedatabaseadapter).[`getView`](/data-table/sdk/reference/data-table-core#getview)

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

`Promise`\<[`View`](/data-table/sdk/reference/data-table-core#view)[]\>

###### Overrides

[`BaseDatabaseAdapter`](/data-table/sdk/reference/data-table-core#abstract-basedatabaseadapter).[`getViews`](/data-table/sdk/reference/data-table-core#getviews)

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

`Promise`\<[`Table`](/data-table/sdk/reference/data-table-core#table)[]\>

###### Overrides

[`BaseDatabaseAdapter`](/data-table/sdk/reference/data-table-core#abstract-basedatabaseadapter).[`listTables`](/data-table/sdk/reference/data-table-core#listtables)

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

###### Overrides

[`BaseDatabaseAdapter`](/data-table/sdk/reference/data-table-core#abstract-basedatabaseadapter).[`removeFileReference`](/data-table/sdk/reference/data-table-core#removefilereference)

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

###### Overrides

[`BaseDatabaseAdapter`](/data-table/sdk/reference/data-table-core#abstract-basedatabaseadapter).[`reorderColumns`](/data-table/sdk/reference/data-table-core#reordercolumns)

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

###### Overrides

[`BaseDatabaseAdapter`](/data-table/sdk/reference/data-table-core#abstract-basedatabaseadapter).[`reorderFileReferences`](/data-table/sdk/reference/data-table-core#reorderfilereferences)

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

###### Overrides

[`BaseDatabaseAdapter`](/data-table/sdk/reference/data-table-core#abstract-basedatabaseadapter).[`reorderSelectOptions`](/data-table/sdk/reference/data-table-core#reorderselectoptions)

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

###### Overrides

[`BaseDatabaseAdapter`](/data-table/sdk/reference/data-table-core#abstract-basedatabaseadapter).[`reorderViews`](/data-table/sdk/reference/data-table-core#reorderviews)

##### transaction()

```ts
transaction<T>(fn): Promise<T>;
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

###### Overrides

[`BaseDatabaseAdapter`](/data-table/sdk/reference/data-table-core#abstract-basedatabaseadapter).[`transaction`](/data-table/sdk/reference/data-table-core#transaction)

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

###### Overrides

[`BaseDatabaseAdapter`](/data-table/sdk/reference/data-table-core#abstract-basedatabaseadapter).[`unarchiveRow`](/data-table/sdk/reference/data-table-core#unarchiverow)

##### updateColumn()

```ts
updateColumn(columnId, updates): Promise<Column>;
```

Update a column

###### Parameters

| Parameter | Type |
| ------ | ------ |
| `columnId` | `string` |
| `updates` | [`UpdateColumnInput`](/data-table/sdk/reference/data-table-core#updatecolumninput) |

###### Returns

`Promise`\<[`Column`](/data-table/sdk/reference/data-table-core#column)\>

###### Overrides

[`BaseDatabaseAdapter`](/data-table/sdk/reference/data-table-core#abstract-basedatabaseadapter).[`updateColumn`](/data-table/sdk/reference/data-table-core#updatecolumn)

##### updateRow()

```ts
updateRow(rowId, cells): Promise<Row>;
```

Update row cells

###### Parameters

| Parameter | Type |
| ------ | ------ |
| `rowId` | `string` |
| `cells` | `Record`\<`string`, [`CellValue`](/data-table/sdk/reference/data-table-core#cellvalue)\> |

###### Returns

`Promise`\<[`Row`](/data-table/sdk/reference/data-table-core#row)\>

###### Overrides

[`BaseDatabaseAdapter`](/data-table/sdk/reference/data-table-core#abstract-basedatabaseadapter).[`updateRow`](/data-table/sdk/reference/data-table-core#updaterow)

##### updateSelectOption()

```ts
updateSelectOption(optionId, updates): Promise<SelectOption>;
```

Update a select option

###### Parameters

| Parameter | Type |
| ------ | ------ |
| `optionId` | `string` |
| `updates` | [`UpdateSelectOptionInput`](/data-table/sdk/reference/data-table-core#updateselectoptioninput) |

###### Returns

`Promise`\<[`SelectOption`](/data-table/sdk/reference/data-table-core#selectoption)\>

###### Overrides

[`BaseDatabaseAdapter`](/data-table/sdk/reference/data-table-core#abstract-basedatabaseadapter).[`updateSelectOption`](/data-table/sdk/reference/data-table-core#updateselectoption)

##### updateTable()

```ts
updateTable(tableId, updates): Promise<Table>;
```

Update a table

###### Parameters

| Parameter | Type |
| ------ | ------ |
| `tableId` | `string` |
| `updates` | [`UpdateTableInput`](/data-table/sdk/reference/data-table-core#updatetableinput) |

###### Returns

`Promise`\<[`Table`](/data-table/sdk/reference/data-table-core#table)\>

###### Overrides

[`BaseDatabaseAdapter`](/data-table/sdk/reference/data-table-core#abstract-basedatabaseadapter).[`updateTable`](/data-table/sdk/reference/data-table-core#updatetable)

##### updateView()

```ts
updateView(viewId, updates): Promise<View>;
```

Update a view

###### Parameters

| Parameter | Type |
| ------ | ------ |
| `viewId` | `string` |
| `updates` | [`UpdateViewInput`](/data-table/sdk/reference/data-table-core#updateviewinput) |

###### Returns

`Promise`\<[`View`](/data-table/sdk/reference/data-table-core#view)\>

###### Overrides

[`BaseDatabaseAdapter`](/data-table/sdk/reference/data-table-core#abstract-basedatabaseadapter).[`updateView`](/data-table/sdk/reference/data-table-core#updateview)

## Interfaces

### PrismaAdapterConfig

#### Properties

| Property | Type | Description |
| ------ | ------ | ------ |
| <a id="property-prisma"></a> `prisma` | `PrismaClient` | Prisma client instance |

## Functions

### addColumn()

```ts
function addColumn(
   prisma, 
   tableId, 
   columnId
): Promise<void>;
```

Add a column to a real table.
Uses transactional DDL on PostgreSQL: DDL + metadata in one transaction.

#### Parameters

| Parameter | Type |
| ------ | ------ |
| `prisma` | `Prisma.TransactionClient` |
| `tableId` | `string` |
| `columnId` | `string` |

#### Returns

`Promise`\<`void`\>

***

### atomicDDL()

```ts
function atomicDDL(
   prisma, 
   ddlFn, 
   metadataFn
): Promise<void>;
```

Atomically execute DDL + metadata operations in a transaction.
PostgreSQL supports transactional DDL, so both succeed or both fail.

#### Parameters

| Parameter | Type |
| ------ | ------ |
| `prisma` | `PrismaClient` |
| `ddlFn` | (`tx`) => `Promise`\<`void`\> |
| `metadataFn` | (`tx`) => `Promise`\<`void`\> |

#### Returns

`Promise`\<`void`\>

***

### createExpressionIndex()

```ts
function createExpressionIndex(
   prisma, 
   tableId, 
   columnId, 
   columnType
): Promise<void>;
```

Create an expression index for type-aware filtering/sorting.

#### Parameters

| Parameter | Type |
| ------ | ------ |
| `prisma` | `PrismaClient` |
| `tableId` | `string` |
| `columnId` | `string` |
| `columnType` | `string` |

#### Returns

`Promise`\<`void`\>

***

### createRealTable()

```ts
function createRealTable(
   prisma, 
   tableId, 
   scalarColumns
): Promise<void>;
```

Create a real table for a data-table table.
System columns (id, _archived, _created_at, _updated_at, parent_row_id) are always created.
Scalar user columns are added as TEXT.

#### Parameters

| Parameter | Type |
| ------ | ------ |
| `prisma` | `Prisma.TransactionClient` |
| `tableId` | `string` |
| `scalarColumns` | [`Column`](/data-table/sdk/reference/data-table-core#column)[] |

#### Returns

`Promise`\<`void`\>

***

### dropColumn()

```ts
function dropColumn(
   prisma, 
   tableId, 
   columnId
): Promise<void>;
```

Drop a column from a real table.

#### Parameters

| Parameter | Type |
| ------ | ------ |
| `prisma` | `PrismaClient` |
| `tableId` | `string` |
| `columnId` | `string` |

#### Returns

`Promise`\<`void`\>

***

### dropExpressionIndex()

```ts
function dropExpressionIndex(
   prisma, 
   tableId, 
   columnId
): Promise<void>;
```

Drop an expression index.

#### Parameters

| Parameter | Type |
| ------ | ------ |
| `prisma` | `PrismaClient` |
| `tableId` | `string` |
| `columnId` | `string` |

#### Returns

`Promise`\<`void`\>

***

### dropRealTable()

```ts
function dropRealTable(prisma, tableId): Promise<void>;
```

Drop a real table.

#### Parameters

| Parameter | Type |
| ------ | ------ |
| `prisma` | `PrismaClient` |
| `tableId` | `string` |

#### Returns

`Promise`\<`void`\>

***

### ensureRealTable()

```ts
function ensureRealTable(prisma, tableId): Promise<void>;
```

Ensure a real table exists for the given table ID.
If not yet migrated, creates the real table and copies data from dt_rows.

#### Parameters

| Parameter | Type |
| ------ | ------ |
| `prisma` | `Prisma.TransactionClient` |
| `tableId` | `string` |

#### Returns

`Promise`\<`void`\>

***

### getTableColumnNames()

```ts
function getTableColumnNames(prisma, tableId): Promise<string[]>;
```

Get the list of actual column names from a real table using information_schema.

#### Parameters

| Parameter | Type |
| ------ | ------ |
| `prisma` | `PrismaClient` |
| `tableId` | `string` |

#### Returns

`Promise`\<`string`[]\>

***

### rollbackMigration()

```ts
function rollbackMigration(prisma, tableId): Promise<void>;
```

Rollback a table migration: drop the real table and reset the migrated flag.
Original dt_rows data is still intact.

#### Parameters

| Parameter | Type |
| ------ | ------ |
| `prisma` | `PrismaClient` |
| `tableId` | `string` |

#### Returns

`Promise`\<`void`\>
