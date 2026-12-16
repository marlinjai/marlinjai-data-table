---
title: "@marlinjai/data-table-react"
description: "Every export of @marlinjai/data-table-react, generated from its source with TypeDoc"
order: 2
type: documentation
tags: [data-table, sdk, reference, generated]
projects: [data-table]
---

# @marlinjai/data-table-react

React components and hooks: DataTableProvider, the table, board and calendar views, cells, and the data hooks.

## Interfaces

### BoardCardProps

#### Properties

| Property | Type |
| ------ | ------ |
| <a id="property-cardproperties"></a> `cardProperties?` | `string`[] |
| <a id="property-columns"></a> `columns` | [`Column`](/data-table/sdk/reference/data-table-core#column)[] |
| <a id="property-isdragging"></a> `isDragging?` | `boolean` |
| <a id="property-onclick"></a> `onClick?` | (`rowId`) => `void` |
| <a id="property-ondragend"></a> `onDragEnd?` | (`e`) => `void` |
| <a id="property-ondragstart"></a> `onDragStart?` | (`e`, `rowId`) => `void` |
| <a id="property-row"></a> `row` | [`Row`](/data-table/sdk/reference/data-table-core#row) |
| <a id="property-selectoptions"></a> `selectOptions?` | `Map`\<`string`, [`SelectOption`](/data-table/sdk/reference/data-table-core#selectoption)[]\> |

***

### BoardColumnMenuProps

#### Properties

| Property | Type |
| ------ | ------ |
| <a id="property-cardcount"></a> `cardCount` | `number` |
| <a id="property-groupvalue"></a> `groupValue` | `string` \| `null` |
| <a id="property-iscollapsed"></a> `isCollapsed` | `boolean` |
| <a id="property-onclose"></a> `onClose` | () => `void` |
| <a id="property-oncollapse"></a> `onCollapse` | () => `void` |
| <a id="property-onhide"></a> `onHide` | () => `void` |
| <a id="property-onsort"></a> `onSort` | (`order`) => `void` |
| <a id="property-position"></a> `position` | `object` |
| `position.x` | `number` |
| `position.y` | `number` |
| <a id="property-sortorder"></a> `sortOrder` | [`BoardColumnSortOrder`](#boardcolumnsortorder) |

***

### BoardColumnProps

#### Properties

| Property | Type |
| ------ | ------ |
| <a id="property-cardproperties-1"></a> `cardProperties?` | `string`[] |
| <a id="property-columns-1"></a> `columns` | [`Column`](/data-table/sdk/reference/data-table-core#column)[] |
| <a id="property-groupoption"></a> `groupOption?` | [`SelectOption`](/data-table/sdk/reference/data-table-core#selectoption) |
| <a id="property-groupvalue-1"></a> `groupValue` | `string` \| `null` |
| <a id="property-iscollapsed-1"></a> `isCollapsed?` | `boolean` |
| <a id="property-isdragover"></a> `isDragOver?` | `boolean` |
| <a id="property-onaddcard"></a> `onAddCard?` | (`groupValue`) => `void` |
| <a id="property-oncardclick"></a> `onCardClick?` | (`rowId`) => `void` |
| <a id="property-oncardreorder"></a> `onCardReorder?` | (`groupValue`, `rowId`, `targetIndex`) => `void` |
| <a id="property-oncollapse-1"></a> `onCollapse?` | (`groupValue`) => `void` |
| <a id="property-ondragend-1"></a> `onDragEnd?` | (`e`) => `void` |
| <a id="property-ondragover"></a> `onDragOver?` | (`e`, `groupValue`) => `void` |
| <a id="property-ondragstart-1"></a> `onDragStart?` | (`e`, `rowId`) => `void` |
| <a id="property-ondrop"></a> `onDrop?` | (`e`, `groupValue`, `targetIndex?`) => `void` |
| <a id="property-onhide-1"></a> `onHide?` | (`groupValue`) => `void` |
| <a id="property-onsort-1"></a> `onSort?` | (`groupValue`, `order`) => `void` |
| <a id="property-rows"></a> `rows` | [`Row`](/data-table/sdk/reference/data-table-core#row)[] |
| <a id="property-selectoptions-1"></a> `selectOptions?` | `Map`\<`string`, [`SelectOption`](/data-table/sdk/reference/data-table-core#selectoption)[]\> |
| <a id="property-sortorder-1"></a> `sortOrder?` | [`BoardColumnSortOrder`](#boardcolumnsortorder) |

***

### BoardViewProps

#### Properties

| Property | Type |
| ------ | ------ |
| <a id="property-classname"></a> `className?` | `string` |
| <a id="property-columns-2"></a> `columns` | [`Column`](/data-table/sdk/reference/data-table-core#column)[] |
| <a id="property-config"></a> `config` | [`BoardViewConfig`](/data-table/sdk/reference/data-table-core#boardviewconfig) |
| <a id="property-isloading"></a> `isLoading?` | `boolean` |
| <a id="property-onaddrow"></a> `onAddRow?` | (`initialCellValues?`) => `void` |
| <a id="property-oncardclick-1"></a> `onCardClick?` | (`rowId`) => `void` |
| <a id="property-oncellchange"></a> `onCellChange?` | (`rowId`, `columnId`, `value`) => `void` |
| <a id="property-onconfigchange"></a> `onConfigChange?` | (`config`) => `void` |
| <a id="property-oncreateselectoption"></a> `onCreateSelectOption?` | (`columnId`, `name`, `color?`) => `Promise`\<[`SelectOption`](/data-table/sdk/reference/data-table-core#selectoption)\> |
| <a id="property-ondeletefile"></a> `onDeleteFile?` | (`rowId`, `columnId`, `fileId`) => `Promise`\<`void`\> |
| <a id="property-ondeleterow"></a> `onDeleteRow?` | (`rowId`) => `void` |
| <a id="property-ondeleteselectoption"></a> `onDeleteSelectOption?` | (`columnId`, `optionId`) => `Promise`\<`void`\> |
| <a id="property-ongetrelationrowtitle"></a> `onGetRelationRowTitle?` | (`tableId`, `rowId`) => `Promise`\<`string`\> |
| <a id="property-onsearchrelationrows"></a> `onSearchRelationRows?` | (`tableId`, `query`) => `Promise`\<[`Row`](/data-table/sdk/reference/data-table-core#row)[]\> |
| <a id="property-onupdateselectoption"></a> `onUpdateSelectOption?` | (`optionId`, `updates`) => `Promise`\<[`SelectOption`](/data-table/sdk/reference/data-table-core#selectoption)\> |
| <a id="property-onuploadfile"></a> `onUploadFile?` | (`rowId`, `columnId`, `file`) => `Promise`\<[`FileReference`](/data-table/sdk/reference/data-table-core#filereference)\> |
| <a id="property-readonly"></a> `readOnly?` | `boolean` |
| <a id="property-rows-1"></a> `rows` | [`Row`](/data-table/sdk/reference/data-table-core#row)[] |
| <a id="property-selectoptions-2"></a> `selectOptions?` | `Map`\<`string`, [`SelectOption`](/data-table/sdk/reference/data-table-core#selectoption)[]\> |
| <a id="property-style"></a> `style?` | `CSSProperties` |
| <a id="property-usebuiltindetailpanel"></a> `useBuiltInDetailPanel?` | `boolean` |

***

### BooleanCellProps

#### Properties

| Property | Type |
| ------ | ------ |
| <a id="property-alignment"></a> `alignment?` | [`TextAlignment`](/data-table/sdk/reference/data-table-core#textalignment) |
| <a id="property-onchange"></a> `onChange` | (`value`) => `void` |
| <a id="property-readonly-1"></a> `readOnly?` | `boolean` |
| <a id="property-value"></a> `value` | `boolean` \| `null` |

***

### CalendarDayProps

#### Properties

| Property | Type |
| ------ | ------ |
| <a id="property-date"></a> `date` | `Date` |
| <a id="property-events"></a> `events` | [`CalendarEvent`](#calendarevent)[] |
| <a id="property-iscurrentmonth"></a> `isCurrentMonth` | `boolean` |
| <a id="property-isselected"></a> `isSelected` | `boolean` |
| <a id="property-istoday"></a> `isToday` | `boolean` |
| <a id="property-maxeventstoshow"></a> `maxEventsToShow?` | `number` |
| <a id="property-ondayclick"></a> `onDayClick` | (`date`) => `void` |
| <a id="property-oneventclick"></a> `onEventClick` | (`row`) => `void` |

***

### CalendarEvent

#### Properties

| Property | Type |
| ------ | ------ |
| <a id="property-dayindex"></a> `dayIndex?` | `number` |
| <a id="property-enddate"></a> `endDate?` | `Date` |
| <a id="property-ismultiday"></a> `isMultiDay?` | `boolean` |
| <a id="property-row-1"></a> `row` | [`Row`](/data-table/sdk/reference/data-table-core#row) |
| <a id="property-startdate"></a> `startDate` | `Date` |
| <a id="property-title"></a> `title` | `string` |
| <a id="property-totaldays"></a> `totalDays?` | `number` |

***

### CalendarViewProps

#### Properties

| Property | Type |
| ------ | ------ |
| <a id="property-classname-1"></a> `className?` | `string` |
| <a id="property-columns-3"></a> `columns` | [`Column`](/data-table/sdk/reference/data-table-core#column)[] |
| <a id="property-config-1"></a> `config` | [`CalendarViewConfig`](/data-table/sdk/reference/data-table-core#calendarviewconfig) |
| <a id="property-isloading-1"></a> `isLoading?` | `boolean` |
| <a id="property-ondatechange"></a> `onDateChange?` | (`date`) => `void` |
| <a id="property-ondayclick-1"></a> `onDayClick?` | (`date`, `events`) => `void` |
| <a id="property-onrowclick"></a> `onRowClick?` | (`row`) => `void` |
| <a id="property-rows-2"></a> `rows` | [`Row`](/data-table/sdk/reference/data-table-core#row)[] |
| <a id="property-style-1"></a> `style?` | `CSSProperties` |

***

### CellRendererProps

#### Properties

| Property | Type |
| ------ | ------ |
| <a id="property-alignment-1"></a> `alignment?` | [`TextAlignment`](/data-table/sdk/reference/data-table-core#textalignment) |
| <a id="property-column"></a> `column` | [`Column`](/data-table/sdk/reference/data-table-core#column) |
| <a id="property-onchange-1"></a> `onChange` | (`value`) => `void` |
| <a id="property-oncreateoption"></a> `onCreateOption?` | (`name`, `color?`) => `Promise`\<[`SelectOption`](/data-table/sdk/reference/data-table-core#selectoption)\> |
| <a id="property-ondeletefile-1"></a> `onDeleteFile?` | (`fileId`) => `Promise`\<`void`\> |
| <a id="property-ondeleteoption"></a> `onDeleteOption?` | (`optionId`) => `Promise`\<`void`\> |
| <a id="property-ongetrelationrowtitle-1"></a> `onGetRelationRowTitle?` | (`tableId`, `rowId`) => `Promise`\<`string`\> |
| <a id="property-onsearchrelationrows-1"></a> `onSearchRelationRows?` | (`tableId`, `query`) => `Promise`\<[`Row`](/data-table/sdk/reference/data-table-core#row)[]\> |
| <a id="property-onupdateoption"></a> `onUpdateOption?` | (`optionId`, `updates`) => `Promise`\<[`SelectOption`](/data-table/sdk/reference/data-table-core#selectoption)\> |
| <a id="property-onuploadfile-1"></a> `onUploadFile?` | (`file`) => `Promise`\<[`FileReference`](/data-table/sdk/reference/data-table-core#filereference)\> |
| <a id="property-readonly-2"></a> `readOnly?` | `boolean` |
| <a id="property-selectoptions-3"></a> `selectOptions?` | [`SelectOption`](/data-table/sdk/reference/data-table-core#selectoption)[] |
| <a id="property-value-1"></a> `value` | [`CellValue`](/data-table/sdk/reference/data-table-core#cellvalue) |

***

### ColumnHeaderMenuProps

#### Properties

| Property | Type |
| ------ | ------ |
| <a id="property-columnid"></a> `columnId` | `string` |
| <a id="property-currentalignment"></a> `currentAlignment` | [`TextAlignment`](/data-table/sdk/reference/data-table-core#textalignment) |
| <a id="property-onalignmentchange"></a> `onAlignmentChange` | (`alignment`) => `void` |
| <a id="property-onclose-1"></a> `onClose` | () => `void` |
| <a id="property-position-1"></a> `position` | `object` |
| `position.x` | `number` |
| `position.y` | `number` |

***

### DataTableActions

#### Properties

| Property | Type |
| ------ | ------ |
| <a id="property-addfilereference"></a> `addFileReference?` | (`input`) => `Promise`\<[`FileReference`](/data-table/sdk/reference/data-table-core#filereference)\> |
| <a id="property-archiverow"></a> `archiveRow?` | (`rowId`) => `Promise`\<`void`\> |
| <a id="property-bulkarchiverows"></a> `bulkArchiveRows?` | (`rowIds`) => `Promise`\<`void`\> |
| <a id="property-bulkdeleterows"></a> `bulkDeleteRows?` | (`rowIds`) => `Promise`\<`void`\> |
| <a id="property-createcolumn"></a> `createColumn?` | (`input`) => `Promise`\<[`Column`](/data-table/sdk/reference/data-table-core#column)\> |
| <a id="property-createrow"></a> `createRow?` | (`input`) => `Promise`\<[`Row`](/data-table/sdk/reference/data-table-core#row)\> |
| <a id="property-createselectoption"></a> `createSelectOption?` | (`input`) => `Promise`\<[`SelectOption`](/data-table/sdk/reference/data-table-core#selectoption)\> |
| <a id="property-createview"></a> `createView?` | (`input`) => `Promise`\<[`View`](/data-table/sdk/reference/data-table-core#view)\> |
| <a id="property-deletecolumn"></a> `deleteColumn?` | (`columnId`) => `Promise`\<`void`\> |
| <a id="property-deleterow"></a> `deleteRow?` | (`rowId`) => `Promise`\<`void`\> |
| <a id="property-deleteselectoption"></a> `deleteSelectOption?` | (`optionId`) => `Promise`\<`void`\> |
| <a id="property-deleteview"></a> `deleteView?` | (`viewId`) => `Promise`\<`void`\> |
| <a id="property-getselectoptions"></a> `getSelectOptions?` | (`columnId`) => `Promise`\<[`SelectOption`](/data-table/sdk/reference/data-table-core#selectoption)[]\> |
| <a id="property-removefilereference"></a> `removeFileReference?` | (`fileRefId`) => `Promise`\<`void`\> |
| <a id="property-reordercolumns"></a> `reorderColumns?` | (`tableId`, `columnIds`) => `Promise`\<`void`\> |
| <a id="property-reorderviews"></a> `reorderViews?` | (`tableId`, `viewIds`) => `Promise`\<`void`\> |
| <a id="property-unarchiverow"></a> `unarchiveRow?` | (`rowId`) => `Promise`\<`void`\> |
| <a id="property-updatecolumn"></a> `updateColumn?` | (`columnId`, `updates`) => `Promise`\<[`Column`](/data-table/sdk/reference/data-table-core#column)\> |
| <a id="property-updaterow"></a> `updateRow?` | (`rowId`, `cells`) => `Promise`\<[`Row`](/data-table/sdk/reference/data-table-core#row)\> |
| <a id="property-updateselectoption"></a> `updateSelectOption?` | (`optionId`, `updates`) => `Promise`\<[`SelectOption`](/data-table/sdk/reference/data-table-core#selectoption)\> |
| <a id="property-updateview"></a> `updateView?` | (`viewId`, `updates`) => `Promise`\<[`View`](/data-table/sdk/reference/data-table-core#view)\> |

***

### DataTableConfig

#### Extended by

- [`DataTableProviderProps`](#datatableproviderprops)
- [`DataTableContextValue`](#datatablecontextvalue)

#### Properties

| Property | Type | Description |
| ------ | ------ | ------ |
| <a id="property-actions"></a> `actions?` | [`DataTableActions`](#datatableactions) | Server action callbacks for mutations. When provided, hooks call these instead of dbAdapter methods. |
| <a id="property-dbadapter"></a> `dbAdapter?` | [`DatabaseAdapter`](/data-table/sdk/reference/data-table-core#databaseadapter) | Database adapter for storing table data. Optional when using initialData + actions (Pattern C). |
| <a id="property-fileadapter"></a> `fileAdapter?` | [`FileStorageAdapter`](/data-table/sdk/reference/data-table-core#filestorageadapter) | File storage adapter for file columns (optional) |
| <a id="property-initialdata"></a> `initialData?` | [`InitialTableData`](#initialtabledata) | Pre-fetched data from server components. When provided, hooks skip their initial client-side fetch. |
| <a id="property-workspaceid"></a> `workspaceId` | `string` | Workspace ID for multi-tenant isolation |

***

### DataTableContextValue

#### Extends

- [`DataTableConfig`](#datatableconfig)

#### Properties

| Property | Type | Description | Overrides | Inherited from |
| ------ | ------ | ------ | ------ | ------ |
| <a id="property-actions-1"></a> `actions?` | [`DataTableActions`](#datatableactions) | Server action callbacks for mutations. When provided, hooks call these instead of dbAdapter methods. | - | [`DataTableConfig`](#datatableconfig).[`actions`](#property-actions) |
| <a id="property-dbadapter-1"></a> `dbAdapter?` | [`DatabaseAdapter`](/data-table/sdk/reference/data-table-core#databaseadapter) | Database adapter for storing table data. Optional when using initialData + actions (Pattern C). | - | [`DataTableConfig`](#datatableconfig).[`dbAdapter`](#property-dbadapter) |
| <a id="property-fileadapter-1"></a> `fileAdapter` | [`FileStorageAdapter`](/data-table/sdk/reference/data-table-core#filestorageadapter) | File storage adapter for file columns (optional) | [`DataTableConfig`](#datatableconfig).[`fileAdapter`](#property-fileadapter) | - |
| <a id="property-initialdata-1"></a> `initialData?` | [`InitialTableData`](#initialtabledata) | Pre-fetched data from server components. When provided, hooks skip their initial client-side fetch. | - | [`DataTableConfig`](#datatableconfig).[`initialData`](#property-initialdata) |
| <a id="property-workspaceid-1"></a> `workspaceId` | `string` | Workspace ID for multi-tenant isolation | - | [`DataTableConfig`](#datatableconfig).[`workspaceId`](#property-workspaceid) |

***

### DataTableProviderProps

#### Extends

- [`DataTableConfig`](#datatableconfig)

#### Properties

| Property | Type | Description | Inherited from |
| ------ | ------ | ------ | ------ |
| <a id="property-actions-2"></a> `actions?` | [`DataTableActions`](#datatableactions) | Server action callbacks for mutations. When provided, hooks call these instead of dbAdapter methods. | [`DataTableConfig`](#datatableconfig).[`actions`](#property-actions) |
| <a id="property-children"></a> `children` | `ReactNode` | - | - |
| <a id="property-dbadapter-2"></a> `dbAdapter?` | [`DatabaseAdapter`](/data-table/sdk/reference/data-table-core#databaseadapter) | Database adapter for storing table data. Optional when using initialData + actions (Pattern C). | [`DataTableConfig`](#datatableconfig).[`dbAdapter`](#property-dbadapter) |
| <a id="property-fileadapter-2"></a> `fileAdapter?` | [`FileStorageAdapter`](/data-table/sdk/reference/data-table-core#filestorageadapter) | File storage adapter for file columns (optional) | [`DataTableConfig`](#datatableconfig).[`fileAdapter`](#property-fileadapter) |
| <a id="property-initialdata-2"></a> `initialData?` | [`InitialTableData`](#initialtabledata) | Pre-fetched data from server components. When provided, hooks skip their initial client-side fetch. | [`DataTableConfig`](#datatableconfig).[`initialData`](#property-initialdata) |
| <a id="property-workspaceid-2"></a> `workspaceId` | `string` | Workspace ID for multi-tenant isolation | [`DataTableConfig`](#datatableconfig).[`workspaceId`](#property-workspaceid) |

***

### DateCellProps

#### Properties

| Property | Type |
| ------ | ------ |
| <a id="property-alignment-2"></a> `alignment?` | [`TextAlignment`](/data-table/sdk/reference/data-table-core#textalignment) |
| <a id="property-config-2"></a> `config?` | [`DateColumnConfig`](/data-table/sdk/reference/data-table-core#datecolumnconfig) |
| <a id="property-onchange-2"></a> `onChange` | (`value`) => `void` |
| <a id="property-readonly-3"></a> `readOnly?` | `boolean` |
| <a id="property-value-2"></a> `value` | `string` \| `Date` \| `null` |

***

### DragState

#### Properties

| Property | Type |
| ------ | ------ |
| <a id="property-draggingid"></a> `draggingId` | `string` \| `null` |
| <a id="property-dragoverid"></a> `dragOverId` | `string` \| `null` |
| <a id="property-dropposition"></a> `dropPosition` | [`DropPosition`](#dropposition) \| `null` |

***

### FileCellProps

#### Properties

| Property | Type |
| ------ | ------ |
| <a id="property-alignment-3"></a> `alignment?` | [`TextAlignment`](/data-table/sdk/reference/data-table-core#textalignment) |
| <a id="property-config-3"></a> `config?` | [`FileColumnConfig`](/data-table/sdk/reference/data-table-core#filecolumnconfig) |
| <a id="property-onchange-3"></a> `onChange` | (`value`) => `void` |
| <a id="property-ondelete"></a> `onDelete?` | (`fileId`) => `Promise`\<`void`\> |
| <a id="property-onupload"></a> `onUpload?` | (`file`) => `Promise`\<[`FileReference`](/data-table/sdk/reference/data-table-core#filereference)\> |
| <a id="property-readonly-4"></a> `readOnly?` | `boolean` |
| <a id="property-value-3"></a> `value` | [`FileReference`](/data-table/sdk/reference/data-table-core#filereference)[] \| `null` |

***

### FilterBarProps

#### Properties

| Property | Type | Description |
| ------ | ------ | ------ |
| <a id="property-bare"></a> `bare?` | `boolean` | Draw the bar without its own frame (no padding, background, border or shadow), for a host that places it inside a toolbar of its own. |
| <a id="property-columns-4"></a> `columns` | [`Column`](/data-table/sdk/reference/data-table-core#column)[] | - |
| <a id="property-filters"></a> `filters` | [`QueryFilter`](/data-table/sdk/reference/data-table-core#queryfilter)[] | - |
| <a id="property-onfilterschange"></a> `onFiltersChange` | (`filters`) => `void` | - |
| <a id="property-selectoptions-4"></a> `selectOptions?` | `Map`\<`string`, [`SelectOption`](/data-table/sdk/reference/data-table-core#selectoption)[]\> | - |

***

### FlatRow

One row of a tree laid out for rendering.

#### Properties

| Property | Type |
| ------ | ------ |
| <a id="property-depth"></a> `depth` | `number` |
| <a id="property-haschildren"></a> `hasChildren` | `boolean` |
| <a id="property-row-2"></a> `row` | [`Row`](/data-table/sdk/reference/data-table-core#row) |

***

### GroupedRow

#### Properties

| Property | Type |
| ------ | ------ |
| <a id="property-iscollapsed-2"></a> `isCollapsed` | `boolean` |
| <a id="property-label"></a> `label` | `string` |
| <a id="property-rows-3"></a> `rows` | [`Row`](/data-table/sdk/reference/data-table-core#row)[] |
| <a id="property-value-4"></a> `value` | `string` |

***

### GroupHeaderProps

#### Properties

| Property | Type | Description |
| ------ | ------ | ------ |
| <a id="property-classname-2"></a> `className?` | `string` | Optional className for custom styling |
| <a id="property-colspan"></a> `colSpan` | `number` | Number of columns to span (used only in table-row mode) |
| <a id="property-iscollapsed-3"></a> `isCollapsed` | `boolean` | Whether the group is collapsed |
| <a id="property-label-1"></a> `label` | `string` | The display label for the group |
| <a id="property-ontogglecollapse"></a> `onToggleCollapse` | () => `void` | Callback when collapse state is toggled |
| <a id="property-rowcount"></a> `rowCount` | `number` | Number of rows in this group |

***

### InitialTableData

#### Properties

| Property | Type |
| ------ | ------ |
| <a id="property-columns-5"></a> `columns?` | [`Column`](/data-table/sdk/reference/data-table-core#column)[] |
| <a id="property-rows-4"></a> `rows?` | `object` |
| `rows.hasMore` | `boolean` |
| `rows.items` | [`Row`](/data-table/sdk/reference/data-table-core#row)[] |
| `rows.total` | `number` |
| <a id="property-selectoptions-5"></a> `selectOptions?` | `Record`\<`string`, [`SelectOption`](/data-table/sdk/reference/data-table-core#selectoption)[]\> |
| <a id="property-views"></a> `views?` | [`View`](/data-table/sdk/reference/data-table-core#view)[] |

***

### MultiSelectCellProps

#### Properties

| Property | Type |
| ------ | ------ |
| <a id="property-alignment-4"></a> `alignment?` | [`TextAlignment`](/data-table/sdk/reference/data-table-core#textalignment) |
| <a id="property-config-4"></a> `config?` | [`MultiSelectColumnConfig`](/data-table/sdk/reference/data-table-core#multiselectcolumnconfig) |
| <a id="property-onchange-4"></a> `onChange` | (`value`) => `void` |
| <a id="property-oncreateoption-1"></a> `onCreateOption?` | (`name`, `color?`) => `Promise`\<[`SelectOption`](/data-table/sdk/reference/data-table-core#selectoption)\> |
| <a id="property-ondeleteoption-1"></a> `onDeleteOption?` | (`optionId`) => `Promise`\<`void`\> |
| <a id="property-onupdateoption-1"></a> `onUpdateOption?` | (`optionId`, `updates`) => `Promise`\<[`SelectOption`](/data-table/sdk/reference/data-table-core#selectoption)\> |
| <a id="property-options"></a> `options` | [`SelectOption`](/data-table/sdk/reference/data-table-core#selectoption)[] |
| <a id="property-readonly-5"></a> `readOnly?` | `boolean` |
| <a id="property-value-5"></a> `value` | `string`[] \| `null` |

***

### NumberCellProps

#### Properties

| Property | Type |
| ------ | ------ |
| <a id="property-alignment-5"></a> `alignment?` | [`TextAlignment`](/data-table/sdk/reference/data-table-core#textalignment) |
| <a id="property-config-5"></a> `config?` | [`NumberColumnConfig`](/data-table/sdk/reference/data-table-core#numbercolumnconfig) |
| <a id="property-onchange-5"></a> `onChange` | (`value`) => `void` |
| <a id="property-readonly-6"></a> `readOnly?` | `boolean` |
| <a id="property-value-6"></a> `value` | `number` \| `null` |

***

### RelationCellProps

#### Properties

| Property | Type |
| ------ | ------ |
| <a id="property-alignment-6"></a> `alignment?` | [`TextAlignment`](/data-table/sdk/reference/data-table-core#textalignment) |
| <a id="property-config-6"></a> `config` | [`RelationColumnConfig`](/data-table/sdk/reference/data-table-core#relationcolumnconfig) |
| <a id="property-onchange-6"></a> `onChange` | (`value`) => `void` |
| <a id="property-ongetrowtitle"></a> `onGetRowTitle?` | (`tableId`, `rowId`) => `Promise`\<`string`\> |
| <a id="property-onsearchrows"></a> `onSearchRows?` | (`tableId`, `query`) => `Promise`\<[`Row`](/data-table/sdk/reference/data-table-core#row)[]\> |
| <a id="property-readonly-7"></a> `readOnly?` | `boolean` |
| <a id="property-value-7"></a> `value` | [`RelationValue`](/data-table/sdk/reference/data-table-core#relationvalue)[] \| `null` |

***

### RelationPickerProps

#### Properties

| Property | Type |
| ------ | ------ |
| <a id="property-limittype"></a> `limitType` | `"single"` \| `"multiple"` |
| <a id="property-onclose-2"></a> `onClose` | () => `void` |
| <a id="property-ondeselect"></a> `onDeselect` | (`rowId`) => `void` |
| <a id="property-onsearchrows-1"></a> `onSearchRows` | (`query`) => `Promise`\<[`Row`](/data-table/sdk/reference/data-table-core#row)[]\> |
| <a id="property-onselect"></a> `onSelect` | (`rowId`, `displayValue`) => `void` |
| <a id="property-position-2"></a> `position` | `object` |
| `position.left` | `number` |
| `position.top` | `number` |
| <a id="property-selectedrowids"></a> `selectedRowIds` | `string`[] |
| <a id="property-targettableid"></a> `targetTableId` | `string` |

***

### RowDetailPanelProps

#### Properties

| Property | Type |
| ------ | ------ |
| <a id="property-columns-6"></a> `columns` | [`Column`](/data-table/sdk/reference/data-table-core#column)[] |
| <a id="property-isopen"></a> `isOpen` | `boolean` |
| <a id="property-oncellchange-1"></a> `onCellChange` | (`columnId`, `value`) => `void` |
| <a id="property-onclose-3"></a> `onClose` | () => `void` |
| <a id="property-oncreateselectoption-1"></a> `onCreateSelectOption?` | (`columnId`, `name`, `color?`) => `Promise`\<[`SelectOption`](/data-table/sdk/reference/data-table-core#selectoption)\> |
| <a id="property-ondeletefile-2"></a> `onDeleteFile?` | (`columnId`, `fileId`) => `Promise`\<`void`\> |
| <a id="property-ondeleterow-1"></a> `onDeleteRow?` | () => `void` |
| <a id="property-ondeleteselectoption-1"></a> `onDeleteSelectOption?` | (`columnId`, `optionId`) => `Promise`\<`void`\> |
| <a id="property-ongetrelationrowtitle-2"></a> `onGetRelationRowTitle?` | (`tableId`, `rowId`) => `Promise`\<`string`\> |
| <a id="property-onsearchrelationrows-2"></a> `onSearchRelationRows?` | (`tableId`, `query`) => `Promise`\<[`Row`](/data-table/sdk/reference/data-table-core#row)[]\> |
| <a id="property-onupdateselectoption-1"></a> `onUpdateSelectOption?` | (`optionId`, `updates`) => `Promise`\<[`SelectOption`](/data-table/sdk/reference/data-table-core#selectoption)\> |
| <a id="property-onuploadfile-2"></a> `onUploadFile?` | (`columnId`, `file`) => `Promise`\<[`FileReference`](/data-table/sdk/reference/data-table-core#filereference)\> |
| <a id="property-readonly-8"></a> `readOnly?` | `boolean` |
| <a id="property-row-3"></a> `row` | [`Row`](/data-table/sdk/reference/data-table-core#row) |
| <a id="property-selectoptions-6"></a> `selectOptions` | `Map`\<`string`, [`SelectOption`](/data-table/sdk/reference/data-table-core#selectoption)[]\> |
| <a id="property-width"></a> `width?` | `number` |

***

### RowTree

Rows arranged by their `parentRowId`: the rows at the top level and each parent's children.

#### Properties

| Property | Type |
| ------ | ------ |
| <a id="property-childrenof"></a> `childrenOf` | `Map`\<`string`, [`Row`](/data-table/sdk/reference/data-table-core#row)[]\> |
| <a id="property-roots"></a> `roots` | [`Row`](/data-table/sdk/reference/data-table-core#row)[] |

***

### SearchBarProps

#### Properties

| Property | Type |
| ------ | ------ |
| <a id="property-classname-3"></a> `className?` | `string` |
| <a id="property-columns-7"></a> `columns` | [`Column`](/data-table/sdk/reference/data-table-core#column)[] |
| <a id="property-debouncems"></a> `debounceMs?` | `number` |
| <a id="property-onsearchresults"></a> `onSearchResults` | (`filteredRows`, `searchTerm`) => `void` |
| <a id="property-placeholder"></a> `placeholder?` | `string` |
| <a id="property-rows-5"></a> `rows` | [`Row`](/data-table/sdk/reference/data-table-core#row)[] |
| <a id="property-style-2"></a> `style?` | `CSSProperties` |

***

### SelectCellProps

#### Properties

| Property | Type |
| ------ | ------ |
| <a id="property-alignment-7"></a> `alignment?` | [`TextAlignment`](/data-table/sdk/reference/data-table-core#textalignment) |
| <a id="property-onchange-7"></a> `onChange` | (`value`) => `void` |
| <a id="property-oncreateoption-2"></a> `onCreateOption?` | (`name`, `color?`) => `Promise`\<[`SelectOption`](/data-table/sdk/reference/data-table-core#selectoption)\> |
| <a id="property-ondeleteoption-2"></a> `onDeleteOption?` | (`optionId`) => `Promise`\<`void`\> |
| <a id="property-onupdateoption-2"></a> `onUpdateOption?` | (`optionId`, `updates`) => `Promise`\<[`SelectOption`](/data-table/sdk/reference/data-table-core#selectoption)\> |
| <a id="property-options-1"></a> `options` | [`SelectOption`](/data-table/sdk/reference/data-table-core#selectoption)[] |
| <a id="property-readonly-9"></a> `readOnly?` | `boolean` |
| <a id="property-value-8"></a> `value` | `string` \| `null` |

***

### SubItemRowProps

#### Properties

| Property | Type |
| ------ | ------ |
| <a id="property-columns-8"></a> `columns` | [`Column`](/data-table/sdk/reference/data-table-core#column)[] |
| <a id="property-depth-1"></a> `depth` | `number` |
| <a id="property-getcolumnwidth"></a> `getColumnWidth` | (`columnId`) => `number` |
| <a id="property-haschildren-1"></a> `hasChildren` | `boolean` |
| <a id="property-isexpanded"></a> `isExpanded` | `boolean` |
| <a id="property-isselected-1"></a> `isSelected` | `boolean` |
| <a id="property-oncellchange-2"></a> `onCellChange?` | (`rowId`, `columnId`, `value`) => `void` |
| <a id="property-oncreateselectoption-2"></a> `onCreateSelectOption?` | (`columnId`, `name`, `color?`) => `Promise`\<[`SelectOption`](/data-table/sdk/reference/data-table-core#selectoption)\> |
| <a id="property-oncreatesubitem"></a> `onCreateSubItem?` | (`parentRowId`) => `void` |
| <a id="property-ondeletefile-3"></a> `onDeleteFile?` | (`rowId`, `columnId`, `fileId`) => `Promise`\<`void`\> |
| <a id="property-ondeleterow-2"></a> `onDeleteRow?` | (`rowId`) => `void` |
| <a id="property-ondeleteselectoption-2"></a> `onDeleteSelectOption?` | (`columnId`, `optionId`) => `Promise`\<`void`\> |
| <a id="property-ongetrelationrowtitle-3"></a> `onGetRelationRowTitle?` | (`tableId`, `rowId`) => `Promise`\<`string`\> |
| <a id="property-onsearchrelationrows-3"></a> `onSearchRelationRows?` | (`tableId`, `query`) => `Promise`\<[`Row`](/data-table/sdk/reference/data-table-core#row)[]\> |
| <a id="property-onselectrow"></a> `onSelectRow?` | (`rowId`) => `void` |
| <a id="property-ontoggleexpand"></a> `onToggleExpand?` | (`rowId`) => `void` |
| <a id="property-onupdateselectoption-2"></a> `onUpdateSelectOption?` | (`optionId`, `updates`) => `Promise`\<[`SelectOption`](/data-table/sdk/reference/data-table-core#selectoption)\> |
| <a id="property-onuploadfile-3"></a> `onUploadFile?` | (`rowId`, `columnId`, `file`) => `Promise`\<[`FileReference`](/data-table/sdk/reference/data-table-core#filereference)\> |
| <a id="property-readonly-10"></a> `readOnly?` | `boolean` |
| <a id="property-row-4"></a> `row` | [`Row`](/data-table/sdk/reference/data-table-core#row) |
| <a id="property-selectoptions-7"></a> `selectOptions?` | `Map`\<`string`, [`SelectOption`](/data-table/sdk/reference/data-table-core#selectoption)[]\> |
| <a id="property-showaddproperty"></a> `showAddProperty?` | `boolean` |
| <a id="property-showdelete"></a> `showDelete?` | `boolean` |
| <a id="property-showselection"></a> `showSelection?` | `boolean` |

***

### TableFooterProps

#### Properties

| Property | Type |
| ------ | ------ |
| <a id="property-borderconfig"></a> `borderConfig?` | [`BorderConfig`](/data-table/sdk/reference/data-table-core#borderconfig) |
| <a id="property-columns-9"></a> `columns` | [`Column`](/data-table/sdk/reference/data-table-core#column)[] |
| <a id="property-columnwidths"></a> `columnWidths?` | `Map`\<`string`, `number`\> |
| <a id="property-footerconfig"></a> `footerConfig?` | [`FooterConfig`](/data-table/sdk/reference/data-table-core#footerconfig) |
| <a id="property-onfooterconfigchange"></a> `onFooterConfigChange?` | (`config`) => `void` |
| <a id="property-rows-6"></a> `rows` | [`Row`](/data-table/sdk/reference/data-table-core#row)[] |
| <a id="property-showaddpropertycolumn"></a> `showAddPropertyColumn?` | `boolean` |
| <a id="property-showdeletecolumn"></a> `showDeleteColumn?` | `boolean` |
| <a id="property-showselectioncolumn"></a> `showSelectionColumn?` | `boolean` |

***

### TableViewProps

#### Properties

| Property | Type | Description |
| ------ | ------ | ------ |
| <a id="property-borderconfig-1"></a> `borderConfig?` | [`BorderConfig`](/data-table/sdk/reference/data-table-core#borderconfig) | Configure table border visibility |
| <a id="property-canholdrows"></a> `canHoldRows?` | (`row`) => `boolean` | Which rows can hold others. Defaults to the rows that have sub-items; pass it when a parent can be told apart otherwise, so one whose sub-items are all filtered out still takes a drop. A row that can hold others is never moved under another, so parents do not nest. |
| <a id="property-classname-4"></a> `className?` | `string` | - |
| <a id="property-columnorder"></a> `columnOrder?` | `string`[] | - |
| <a id="property-columns-10"></a> `columns` | [`Column`](/data-table/sdk/reference/data-table-core#column)[] | - |
| <a id="property-enablekeyboardnav"></a> `enableKeyboardNav?` | `boolean` | Enable keyboard cell navigation (arrow keys, Enter to edit, Tab to move). Defaults to true. |
| <a id="property-footerconfig-1"></a> `footerConfig?` | [`FooterConfig`](/data-table/sdk/reference/data-table-core#footerconfig) | - |
| <a id="property-getsubitemsummary"></a> `getSubItemSummary?` | (`row`, `children`, `column`) => [`CellValue`](/data-table/sdk/reference/data-table-core#cellvalue) \| `undefined` | A value a parent row shows in a column in place of its own cell, computed from its direct children (a sum of their amounts, for example). Asked for every row while sub-items are enabled, with an empty list for a row without children; return `undefined` to show the row's own cell. The value is only drawn, read-only: it is never written and never part of `rows`. |
| <a id="property-getsubitemsummarynote"></a> `getSubItemSummaryNote?` | (`row`, `children`, `column`) => `string` \| `undefined` | A short note shown next to a value from `getSubItemSummary`, for a summary that does not cover every child ("1 of 2", for example). Only asked where `getSubItemSummary` returned a value; return `undefined` for no note. |
| <a id="property-groupconfig"></a> `groupConfig?` | [`GroupConfig`](/data-table/sdk/reference/data-table-core#groupconfig) | - |
| <a id="property-hasmore"></a> `hasMore?` | `boolean` | - |
| <a id="property-iscountedrow"></a> `isCountedRow?` | (`row`) => `boolean` | Whether a row counts in the number a group header shows and in the footer calculations. Defaults to every row. Lets a row that only holds others stay out of the counts. |
| <a id="property-isloading-2"></a> `isLoading?` | `boolean` | - |
| <a id="property-moverowsdisabled"></a> `moveRowsDisabled?` | `boolean` | Pause every move by grip for a moment, between sections too: the grips leave, the column they sit in stays. |
| <a id="property-onactiverowchange"></a> `onActiveRowChange?` | (`rowId`) => `void` | Fires whenever the keyboard-focused row changes (the row of the active cell), with `null` when focus leaves the grid. Lets consumers treat the focused row as an implicit single-row selection (Notion-style) for bulk actions without requiring a checkbox tick. |
| <a id="property-onaddproperty"></a> `onAddProperty?` | (`name`, `type`) => `void` | - |
| <a id="property-onaddrow-1"></a> `onAddRow?` | () => `void` | - |
| <a id="property-oncellchange-3"></a> `onCellChange?` | (`rowId`, `columnId`, `value`) => `void` | - |
| <a id="property-oncollapserow"></a> `onCollapseRow?` | (`rowId`) => `void` | - |
| <a id="property-oncolumnalignmentchange"></a> `onColumnAlignmentChange?` | (`columnId`, `alignment`) => `void` | Called when column alignment changes via context menu |
| <a id="property-oncolumnreorder"></a> `onColumnReorder?` | (`columnId`, `newPosition`) => `void` | - |
| <a id="property-oncolumnresize"></a> `onColumnResize?` | (`columnId`, `width`) => `void` | - |
| <a id="property-oncreateselectoption-3"></a> `onCreateSelectOption?` | (`columnId`, `name`, `color?`) => `Promise`\<[`SelectOption`](/data-table/sdk/reference/data-table-core#selectoption)\> | - |
| <a id="property-oncreatesubitem-1"></a> `onCreateSubItem?` | (`parentRowId`) => `void` | - |
| <a id="property-ondeletefile-4"></a> `onDeleteFile?` | (`rowId`, `columnId`, `fileId`) => `Promise`\<`void`\> | - |
| <a id="property-ondeleterow-3"></a> `onDeleteRow?` | (`rowId`) => `void` | - |
| <a id="property-ondeleteselectoption-3"></a> `onDeleteSelectOption?` | (`columnId`, `optionId`) => `Promise`\<`void`\> | - |
| <a id="property-onexpandrow"></a> `onExpandRow?` | (`rowId`) => `void` | - |
| <a id="property-onfoldall"></a> `onFoldAll?` | (`state`) => `void` | "Collapse all" and "Expand all" in a grouped table with sub-items. Called once with the whole new fold state, sections and parents together, so the consumer stores it in one write. Without it the control folds sections only. |
| <a id="property-onfooterconfigchange-1"></a> `onFooterConfigChange?` | (`config`) => `void` | - |
| <a id="property-ongetrelationrowtitle-4"></a> `onGetRelationRowTitle?` | (`tableId`, `rowId`) => `Promise`\<`string`\> | - |
| <a id="property-ongroupconfigchange"></a> `onGroupConfigChange?` | (`config`) => `void` | - |
| <a id="property-onloadmore"></a> `onLoadMore?` | () => `void` | - |
| <a id="property-onmoverows"></a> `onMoveRows?` | (`rowIds`, `parentRowId`, `order?`) => `void` | Move rows under another parent by dragging them by their grip, sub-items included. Dropped on a parent row, or on one of its sub-items, `parentRowId` is that parent; dropped on the section around them, it is null and the rows are top-level rows again. Without it a sub-item has no grip. With `reorderSubItems`, a drop between two sub-items also passes `order`: the ids under that parent as shown, top to bottom, after the drop. |
| <a id="property-onrowopen"></a> `onRowOpen?` | (`row`) => `void` | Called when the user clicks the "OPEN" button on a row. Shows a hover button in the primary column. |
| <a id="property-onsearchrelationrows-4"></a> `onSearchRelationRows?` | (`tableId`, `query`) => `Promise`\<[`Row`](/data-table/sdk/reference/data-table-core#row)[]\> | - |
| <a id="property-onselectionchange"></a> `onSelectionChange?` | (`selectedRows`) => `void` | - |
| <a id="property-onsortchange"></a> `onSortChange?` | (`sorts`) => `void` | - |
| <a id="property-ontogglegroupcollapse"></a> `onToggleGroupCollapse?` | (`groupValue`) => `void` | - |
| <a id="property-onupdateselectoption-3"></a> `onUpdateSelectOption?` | (`optionId`, `updates`) => `Promise`\<[`SelectOption`](/data-table/sdk/reference/data-table-core#selectoption)\> | - |
| <a id="property-onuploadfile-4"></a> `onUploadFile?` | (`rowId`, `columnId`, `file`) => `Promise`\<[`FileReference`](/data-table/sdk/reference/data-table-core#filereference)\> | - |
| <a id="property-readonly-11"></a> `readOnly?` | `boolean` | - |
| <a id="property-reordersubitems"></a> `reorderSubItems?` | `boolean` | Let sub-items be put in order under their parent: by dropping them between two others, or with Alt+Arrow up and down on the focused row. The order is the caller's to keep, through `onMoveRows` and the order of `rows`. While the table is sorted by a column that sort decides and this is off. |
| <a id="property-rowgriplabel"></a> `rowGripLabel?` | `string` | Tooltip and accessible name of a row's grip. |
| <a id="property-rows-7"></a> `rows` | [`Row`](/data-table/sdk/reference/data-table-core#row)[] | - |
| <a id="property-selectedrows"></a> `selectedRows?` | `Set`\<`string`\> | - |
| <a id="property-selectoptions-8"></a> `selectOptions?` | `Map`\<`string`, [`SelectOption`](/data-table/sdk/reference/data-table-core#selectoption)[]\> | - |
| <a id="property-showfooter"></a> `showFooter?` | `boolean` | - |
| <a id="property-sorts"></a> `sorts?` | [`QuerySort`](/data-table/sdk/reference/data-table-core#querysort)[] | - |
| <a id="property-style-3"></a> `style?` | `CSSProperties` | - |
| <a id="property-subitemsconfig"></a> `subItemsConfig?` | [`SubItemsConfig`](/data-table/sdk/reference/data-table-core#subitemsconfig) | - |

***

### TextCellProps

#### Properties

| Property | Type |
| ------ | ------ |
| <a id="property-alignment-8"></a> `alignment?` | [`TextAlignment`](/data-table/sdk/reference/data-table-core#textalignment) |
| <a id="property-config-7"></a> `config?` | [`TextColumnConfig`](/data-table/sdk/reference/data-table-core#textcolumnconfig) |
| <a id="property-onchange-8"></a> `onChange` | (`value`) => `void` |
| <a id="property-readonly-12"></a> `readOnly?` | `boolean` |
| <a id="property-value-9"></a> `value` | `string` \| `null` |

***

### TimestampCellProps

#### Properties

| Property | Type |
| ------ | ------ |
| <a id="property-alignment-9"></a> `alignment?` | [`TextAlignment`](/data-table/sdk/reference/data-table-core#textalignment) |
| <a id="property-column-1"></a> `column` | [`Column`](/data-table/sdk/reference/data-table-core#column) |
| <a id="property-value-10"></a> `value` | `string` \| `Date` \| `null` \| `undefined` |

***

### UrlCellProps

#### Properties

| Property | Type |
| ------ | ------ |
| <a id="property-alignment-10"></a> `alignment?` | [`TextAlignment`](/data-table/sdk/reference/data-table-core#textalignment) |
| <a id="property-config-8"></a> `config?` | [`UrlColumnConfig`](/data-table/sdk/reference/data-table-core#urlcolumnconfig) |
| <a id="property-onchange-9"></a> `onChange` | (`value`) => `void` |
| <a id="property-readonly-13"></a> `readOnly?` | `boolean` |
| <a id="property-value-11"></a> `value` | `string` \| `null` |

***

### UseColumnsOptions

#### Properties

| Property | Type |
| ------ | ------ |
| <a id="property-initialcolumns"></a> `initialColumns?` | [`Column`](/data-table/sdk/reference/data-table-core#column)[] |
| <a id="property-tableid"></a> `tableId` | `string` |

***

### UseColumnsResult

#### Properties

| Property | Type |
| ------ | ------ |
| <a id="property-addcolumn"></a> `addColumn` | (`input`) => `Promise`\<[`Column`](/data-table/sdk/reference/data-table-core#column)\> |
| <a id="property-addselectoption"></a> `addSelectOption` | (`input`) => `Promise`\<[`SelectOption`](/data-table/sdk/reference/data-table-core#selectoption)\> |
| <a id="property-columns-11"></a> `columns` | [`Column`](/data-table/sdk/reference/data-table-core#column)[] |
| <a id="property-deletecolumn-1"></a> `deleteColumn` | (`columnId`) => `Promise`\<`void`\> |
| <a id="property-deleteselectoption-1"></a> `deleteSelectOption` | (`optionId`) => `Promise`\<`void`\> |
| <a id="property-error"></a> `error` | `Error` \| `null` |
| <a id="property-getselectoptions-1"></a> `getSelectOptions` | (`columnId`) => `Promise`\<[`SelectOption`](/data-table/sdk/reference/data-table-core#selectoption)[]\> |
| <a id="property-isloading-3"></a> `isLoading` | `boolean` |
| <a id="property-refresh"></a> `refresh` | () => `Promise`\<`void`\> |
| <a id="property-reordercolumns-1"></a> `reorderColumns` | (`columnIds`) => `Promise`\<`void`\> |
| <a id="property-updatecolumn-1"></a> `updateColumn` | (`columnId`, `updates`) => `Promise`\<[`Column`](/data-table/sdk/reference/data-table-core#column)\> |
| <a id="property-updateselectoption-1"></a> `updateSelectOption` | (`optionId`, `updates`) => `Promise`\<[`SelectOption`](/data-table/sdk/reference/data-table-core#selectoption)\> |

***

### UseDragAndDropOptions

#### Properties

| Property | Type |
| ------ | ------ |
| <a id="property-isdisabled"></a> `isDisabled?` | `boolean` |
| <a id="property-items"></a> `items` | `object`[] |
| <a id="property-onreorder"></a> `onReorder?` | (`itemId`, `newPosition`) => `void` |

***

### UseDragAndDropResult

#### Properties

| Property | Type |
| ------ | ------ |
| <a id="property-dragstate"></a> `dragState` | [`DragState`](#dragstate) |
| <a id="property-getdragprops"></a> `getDragProps` | (`itemId`) => `object` |
| <a id="property-getdropposition"></a> `getDropPosition` | (`itemId`) => [`DropPosition`](#dropposition) \| `null` |
| <a id="property-handlers"></a> `handlers` | `object` |
| `handlers.onDragEnd` | (`e`) => `void` |
| `handlers.onDragLeave` | (`e`) => `void` |
| `handlers.onDragOver` | (`e`, `itemId`) => `void` |
| `handlers.onDragStart` | (`e`, `itemId`) => `void` |
| `handlers.onDrop` | (`e`, `itemId`) => `void` |
| <a id="property-isdragging-1"></a> `isDragging` | `boolean` |
| <a id="property-isdroptarget"></a> `isDropTarget` | (`itemId`) => `boolean` |
| <a id="property-isitemdragging"></a> `isItemDragging` | (`itemId`) => `boolean` |

***

### UseGroupingOptions

#### Properties

| Property | Type |
| ------ | ------ |
| <a id="property-columns-12"></a> `columns` | [`Column`](/data-table/sdk/reference/data-table-core#column)[] |
| <a id="property-groupconfig-1"></a> `groupConfig?` | [`GroupConfig`](/data-table/sdk/reference/data-table-core#groupconfig) |
| <a id="property-rows-8"></a> `rows` | [`Row`](/data-table/sdk/reference/data-table-core#row)[] |
| <a id="property-selectoptions-9"></a> `selectOptions?` | `Map`\<`string`, [`SelectOption`](/data-table/sdk/reference/data-table-core#selectoption)[]\> |

***

### UseGroupingResult

#### Properties

| Property | Type |
| ------ | ------ |
| <a id="property-groups"></a> `groups` | [`GroupedRow`](#groupedrow)[] |
| <a id="property-isgrouped"></a> `isGrouped` | `boolean` |

***

### UseRowsOptions

#### Properties

| Property | Type |
| ------ | ------ |
| <a id="property-includearchived"></a> `includeArchived?` | `boolean` |
| <a id="property-initialfilters"></a> `initialFilters?` | [`QueryFilter`](/data-table/sdk/reference/data-table-core#queryfilter)[] |
| <a id="property-initialrows"></a> `initialRows?` | `object` |
| `initialRows.hasMore` | `boolean` |
| `initialRows.items` | [`Row`](/data-table/sdk/reference/data-table-core#row)[] |
| `initialRows.total` | `number` |
| <a id="property-initialsorts"></a> `initialSorts?` | [`QuerySort`](/data-table/sdk/reference/data-table-core#querysort)[] |
| <a id="property-pagesize"></a> `pageSize?` | `number` |
| <a id="property-tableid-1"></a> `tableId` | `string` |

***

### UseRowsResult

#### Properties

| Property | Type |
| ------ | ------ |
| <a id="property-addfilter"></a> `addFilter` | (`filter`) => `void` |
| <a id="property-addrow"></a> `addRow` | (`options?`) => `Promise`\<[`Row`](/data-table/sdk/reference/data-table-core#row)\> |
| <a id="property-archiverow-1"></a> `archiveRow` | (`rowId`) => `Promise`\<`void`\> |
| <a id="property-bulkarchive"></a> `bulkArchive` | (`rowIds`) => `Promise`\<`void`\> |
| <a id="property-bulkdelete"></a> `bulkDelete` | (`rowIds`) => `Promise`\<`void`\> |
| <a id="property-clearfilters"></a> `clearFilters` | () => `void` |
| <a id="property-deleterow-1"></a> `deleteRow` | (`rowId`) => `Promise`\<`void`\> |
| <a id="property-error-1"></a> `error` | `Error` \| `null` |
| <a id="property-filters-1"></a> `filters` | [`QueryFilter`](/data-table/sdk/reference/data-table-core#queryfilter)[] |
| <a id="property-hasmore-1"></a> `hasMore` | `boolean` |
| <a id="property-isloading-4"></a> `isLoading` | `boolean` |
| <a id="property-loadmore"></a> `loadMore` | () => `Promise`\<`void`\> |
| <a id="property-refresh-1"></a> `refresh` | () => `Promise`\<`void`\> |
| <a id="property-removefilter"></a> `removeFilter` | (`columnId`) => `void` |
| <a id="property-rows-9"></a> `rows` | [`Row`](/data-table/sdk/reference/data-table-core#row)[] |
| <a id="property-setfilters"></a> `setFilters` | (`filters`) => `void` |
| <a id="property-setsorts"></a> `setSorts` | (`sorts`) => `void` |
| <a id="property-sorts-1"></a> `sorts` | [`QuerySort`](/data-table/sdk/reference/data-table-core#querysort)[] |
| <a id="property-total"></a> `total` | `number` |
| <a id="property-unarchiverow-1"></a> `unarchiveRow` | (`rowId`) => `Promise`\<`void`\> |
| <a id="property-updaterow-1"></a> `updateRow` | (`rowId`, `cells`) => `Promise`\<[`Row`](/data-table/sdk/reference/data-table-core#row)\> |

***

### UseTableOptions

#### Properties

| Property | Type |
| ------ | ------ |
| <a id="property-includearchived-1"></a> `includeArchived?` | `boolean` |
| <a id="property-initialfilters-1"></a> `initialFilters?` | [`QueryFilter`](/data-table/sdk/reference/data-table-core#queryfilter)[] |
| <a id="property-initialsorts-1"></a> `initialSorts?` | [`QuerySort`](/data-table/sdk/reference/data-table-core#querysort)[] |
| <a id="property-pagesize-1"></a> `pageSize?` | `number` |
| <a id="property-tableid-2"></a> `tableId` | `string` |

***

### UseTableResult

#### Properties

| Property | Type | Description |
| ------ | ------ | ------ |
| <a id="property-addcolumn-1"></a> `addColumn` | (`input`) => `Promise`\<[`Column`](/data-table/sdk/reference/data-table-core#column)\> | - |
| <a id="property-addfilter-1"></a> `addFilter` | (`filter`) => `void` | - |
| <a id="property-addrow-1"></a> `addRow` | (`options?`) => `Promise`\<[`Row`](/data-table/sdk/reference/data-table-core#row)\> | - |
| <a id="property-archiverow-2"></a> `archiveRow` | (`rowId`) => `Promise`\<`void`\> | - |
| <a id="property-clearfilters-1"></a> `clearFilters` | () => `void` | - |
| <a id="property-columns-13"></a> `columns` | [`Column`](/data-table/sdk/reference/data-table-core#column)[] | - |
| <a id="property-columnserror"></a> `columnsError` | `Error` \| `null` | - |
| <a id="property-createselectoption-1"></a> `createSelectOption` | (`columnId`, `name`, `color?`) => `Promise`\<[`SelectOption`](/data-table/sdk/reference/data-table-core#selectoption)\> | - |
| <a id="property-deletecolumn-2"></a> `deleteColumn` | (`columnId`) => `Promise`\<`void`\> | - |
| <a id="property-deletefile"></a> `deleteFile` | (`rowId`, `columnId`, `fileId`) => `Promise`\<`void`\> | - |
| <a id="property-deleterow-2"></a> `deleteRow` | (`rowId`) => `Promise`\<`void`\> | - |
| <a id="property-deleteselectoption-2"></a> `deleteSelectOption` | (`columnId`, `optionId`) => `Promise`\<`void`\> | - |
| <a id="property-filters-2"></a> `filters` | [`QueryFilter`](/data-table/sdk/reference/data-table-core#queryfilter)[] | - |
| <a id="property-hasmore-2"></a> `hasMore` | `boolean` | - |
| <a id="property-iscolumnsloading"></a> `isColumnsLoading` | `boolean` | - |
| <a id="property-isrowsloading"></a> `isRowsLoading` | `boolean` | - |
| <a id="property-istableloading"></a> `isTableLoading` | `boolean` | - |
| <a id="property-loadmore-1"></a> `loadMore` | () => `Promise`\<`void`\> | - |
| <a id="property-loadselectoptions"></a> `loadSelectOptions` | (`columnId`) => `Promise`\<`void`\> | - |
| <a id="property-refresh-2"></a> `refresh` | () => `Promise`\<`void`\> | - |
| <a id="property-removefilter-1"></a> `removeFilter` | (`columnId`) => `void` | - |
| <a id="property-reordercolumns-2"></a> `reorderColumns` | (`columnIds`) => `Promise`\<`void`\> | - |
| <a id="property-rows-10"></a> `rows` | [`Row`](/data-table/sdk/reference/data-table-core#row)[] | - |
| <a id="property-rowserror"></a> `rowsError` | `Error` \| `null` | - |
| <a id="property-selectoptions-10"></a> `selectOptions` | `Map`\<`string`, [`SelectOption`](/data-table/sdk/reference/data-table-core#selectoption)[]\> | - |
| <a id="property-selectoptionserror"></a> `selectOptionsError` | `Error` \| `null` | The last failed select option load; the failed column is asked again on the next change. |
| <a id="property-setfilters-1"></a> `setFilters` | (`filters`) => `void` | - |
| <a id="property-setsorts-1"></a> `setSorts` | (`sorts`) => `void` | - |
| <a id="property-sorts-2"></a> `sorts` | [`QuerySort`](/data-table/sdk/reference/data-table-core#querysort)[] | - |
| <a id="property-table"></a> `table` | [`Table`](/data-table/sdk/reference/data-table-core#table) \| `null` | - |
| <a id="property-tableerror"></a> `tableError` | `Error` \| `null` | - |
| <a id="property-total-1"></a> `total` | `number` | - |
| <a id="property-updatecell"></a> `updateCell` | (`rowId`, `columnId`, `value`) => `Promise`\<[`Row`](/data-table/sdk/reference/data-table-core#row)\> | - |
| <a id="property-updatecolumn-2"></a> `updateColumn` | (`columnId`, `updates`) => `Promise`\<[`Column`](/data-table/sdk/reference/data-table-core#column)\> | - |
| <a id="property-updaterow-2"></a> `updateRow` | (`rowId`, `cells`) => `Promise`\<[`Row`](/data-table/sdk/reference/data-table-core#row)\> | - |
| <a id="property-updateselectoption-2"></a> `updateSelectOption` | (`optionId`, `updates`) => `Promise`\<[`SelectOption`](/data-table/sdk/reference/data-table-core#selectoption)\> | - |
| <a id="property-updatetable"></a> `updateTable` | (`updates`) => `Promise`\<[`Table`](/data-table/sdk/reference/data-table-core#table)\> | - |
| <a id="property-uploadfile"></a> `uploadFile` | (`rowId`, `columnId`, `file`) => `Promise`\<[`FileReference`](/data-table/sdk/reference/data-table-core#filereference)\> | - |

***

### UseTablesResult

#### Properties

| Property | Type |
| ------ | ------ |
| <a id="property-createtable"></a> `createTable` | (`input`) => `Promise`\<[`Table`](/data-table/sdk/reference/data-table-core#table)\> |
| <a id="property-deletetable"></a> `deleteTable` | (`tableId`) => `Promise`\<`void`\> |
| <a id="property-error-2"></a> `error` | `Error` \| `null` |
| <a id="property-isloading-5"></a> `isLoading` | `boolean` |
| <a id="property-refresh-3"></a> `refresh` | () => `Promise`\<`void`\> |
| <a id="property-tables"></a> `tables` | [`Table`](/data-table/sdk/reference/data-table-core#table)[] |
| <a id="property-updatetable-1"></a> `updateTable` | (`tableId`, `updates`) => `Promise`\<[`Table`](/data-table/sdk/reference/data-table-core#table)\> |

***

### UseViewsOptions

#### Properties

| Property | Type | Description |
| ------ | ------ | ------ |
| <a id="property-initialviews"></a> `initialViews?` | [`View`](/data-table/sdk/reference/data-table-core#view)[] | Pre-fetched views; the hook then skips its first fetch. Without it the hook takes `initialData.views` from `DataTableProvider`. |
| <a id="property-tableid-3"></a> `tableId` | `string` | - |

***

### UseViewsResult

#### Properties

| Property | Type |
| ------ | ------ |
| <a id="property-createview-1"></a> `createView` | (`input`) => `Promise`\<[`View`](/data-table/sdk/reference/data-table-core#view)\> |
| <a id="property-currentview"></a> `currentView` | [`View`](/data-table/sdk/reference/data-table-core#view) \| `null` |
| <a id="property-deleteview-1"></a> `deleteView` | (`viewId`) => `Promise`\<`void`\> |
| <a id="property-error-3"></a> `error` | `Error` \| `null` |
| <a id="property-isloading-6"></a> `isLoading` | `boolean` |
| <a id="property-refresh-4"></a> `refresh` | () => `Promise`\<`void`\> |
| <a id="property-reorderviews-1"></a> `reorderViews` | (`viewIds`) => `Promise`\<`void`\> |
| <a id="property-setcurrentview"></a> `setCurrentView` | (`viewId`) => `void` |
| <a id="property-updateview-1"></a> `updateView` | (`viewId`, `updates`) => `Promise`\<[`View`](/data-table/sdk/reference/data-table-core#view)\> |
| <a id="property-views-1"></a> `views` | [`View`](/data-table/sdk/reference/data-table-core#view)[] |

***

### ViewSwitcherProps

#### Properties

| Property | Type |
| ------ | ------ |
| <a id="property-currentviewid"></a> `currentViewId` | `string` \| `null` |
| <a id="property-oncreateview"></a> `onCreateView` | (`type`) => `void` |
| <a id="property-ondeleteview"></a> `onDeleteView` | (`viewId`) => `void` |
| <a id="property-onrenameview"></a> `onRenameView` | (`viewId`, `name`) => `void` |
| <a id="property-onviewchange"></a> `onViewChange` | (`viewId`) => `void` |
| <a id="property-views-2"></a> `views` | [`View`](/data-table/sdk/reference/data-table-core#view)[] |

## Type Aliases

### BoardColumnSortOrder

```ts
type BoardColumnSortOrder = "manual" | "alphabetical" | "date";
```

***

### DropPosition

```ts
type DropPosition = "before" | "after";
```

## Variables

### EMPTY\_GROUP\_KEY

```ts
const EMPTY_GROUP_KEY: "__empty__" = '__empty__';
```

The key of the group that holds rows without a value in the grouped column.

***

### SubItemRow

```ts
const SubItemRow: NamedExoticComponent<SubItemRowProps>;
```

## Functions

### BoardCard()

```ts
function BoardCard(__namedParameters): Element;
```

#### Parameters

| Parameter | Type |
| ------ | ------ |
| `__namedParameters` | [`BoardCardProps`](#boardcardprops) |

#### Returns

`Element`

***

### BoardColumn()

```ts
function BoardColumn(__namedParameters): Element;
```

#### Parameters

| Parameter | Type |
| ------ | ------ |
| `__namedParameters` | [`BoardColumnProps`](#boardcolumnprops) |

#### Returns

`Element`

***

### BoardColumnMenu()

```ts
function BoardColumnMenu(__namedParameters): Element;
```

#### Parameters

| Parameter | Type |
| ------ | ------ |
| `__namedParameters` | [`BoardColumnMenuProps`](#boardcolumnmenuprops) |

#### Returns

`Element`

***

### BoardView()

```ts
function BoardView(__namedParameters): Element;
```

#### Parameters

| Parameter | Type |
| ------ | ------ |
| `__namedParameters` | [`BoardViewProps`](#boardviewprops) |

#### Returns

`Element`

***

### BooleanCell()

```ts
function BooleanCell(__namedParameters): Element;
```

#### Parameters

| Parameter | Type |
| ------ | ------ |
| `__namedParameters` | [`BooleanCellProps`](#booleancellprops) |

#### Returns

`Element`

***

### buildRowTree()

```ts
function buildRowTree(rows): RowTree;
```

Arrange rows into a tree. The order of `rows` is kept, at the top level and
among the children of one parent.

A row stays at the top level when it has no parent, when its parent is not in
`rows` (filtered out, not matched by a search, deleted), or when its chain of
parents runs in a circle. A row therefore appears exactly once, and never
disappears because the row above it is missing.

#### Parameters

| Parameter | Type |
| ------ | ------ |
| `rows` | [`Row`](/data-table/sdk/reference/data-table-core#row)[] |

#### Returns

[`RowTree`](#rowtree)

***

### CalendarDay()

```ts
function CalendarDay(__namedParameters): Element;
```

#### Parameters

| Parameter | Type |
| ------ | ------ |
| `__namedParameters` | [`CalendarDayProps`](#calendardayprops) |

#### Returns

`Element`

***

### CalendarView()

```ts
function CalendarView(__namedParameters): Element;
```

#### Parameters

| Parameter | Type |
| ------ | ------ |
| `__namedParameters` | [`CalendarViewProps`](#calendarviewprops) |

#### Returns

`Element`

***

### canMoveBetweenGroups()

```ts
function canMoveBetweenGroups(columnType): boolean;
```

True when a row can be put into another group by writing the grouped column:
the column type must be one whose value a group key can be turned back into.
Dates are left out (a group is a day, a cell may carry a time), and so are
computed columns (formula, rollup, timestamps), which cannot be written.

#### Parameters

| Parameter | Type |
| ------ | ------ |
| `columnType` | `string` |

#### Returns

`boolean`

***

### CellRenderer()

```ts
function CellRenderer(__namedParameters): Element;
```

#### Parameters

| Parameter | Type |
| ------ | ------ |
| `__namedParameters` | [`CellRendererProps`](#cellrendererprops) |

#### Returns

`Element`

***

### ColumnHeaderMenu()

```ts
function ColumnHeaderMenu(__namedParameters): ReactPortal;
```

#### Parameters

| Parameter | Type |
| ------ | ------ |
| `__namedParameters` | [`ColumnHeaderMenuProps`](#columnheadermenuprops) |

#### Returns

`ReactPortal`

***

### DataTableProvider()

```ts
function DataTableProvider(__namedParameters): Element;
```

#### Parameters

| Parameter | Type |
| ------ | ------ |
| `__namedParameters` | [`DataTableProviderProps`](#datatableproviderprops) |

#### Returns

`Element`

***

### DateCell()

```ts
function DateCell(__namedParameters): Element;
```

#### Parameters

| Parameter | Type |
| ------ | ------ |
| `__namedParameters` | [`DateCellProps`](#datecellprops) |

#### Returns

`Element`

***

### descendantsOf()

```ts
function descendantsOf(rowId, childrenOf): Row[];
```

Every row below the given one, at any depth.

#### Parameters

| Parameter | Type |
| ------ | ------ |
| `rowId` | `string` |
| `childrenOf` | `Map`\<`string`, [`Row`](/data-table/sdk/reference/data-table-core#row)[]\> |

#### Returns

[`Row`](/data-table/sdk/reference/data-table-core#row)[]

***

### FileCell()

```ts
function FileCell(__namedParameters): Element;
```

#### Parameters

| Parameter | Type |
| ------ | ------ |
| `__namedParameters` | [`FileCellProps`](#filecellprops) |

#### Returns

`Element`

***

### FilterBar()

```ts
function FilterBar(__namedParameters): Element;
```

#### Parameters

| Parameter | Type |
| ------ | ------ |
| `__namedParameters` | [`FilterBarProps`](#filterbarprops) |

#### Returns

`Element`

***

### flattenRowTree()

```ts
function flattenRowTree(
   roots, 
   childrenOf, 
   collapsed?
): FlatRow[];
```

Lay the given top-level rows out with everything below them, parents first.
The children of a row in `collapsed` are left out.

#### Parameters

| Parameter | Type |
| ------ | ------ |
| `roots` | [`Row`](/data-table/sdk/reference/data-table-core#row)[] |
| `childrenOf` | `Map`\<`string`, [`Row`](/data-table/sdk/reference/data-table-core#row)[]\> |
| `collapsed?` | `ReadonlySet`\<`string`\> |

#### Returns

[`FlatRow`](#flatrow)[]

***

### GroupHeader()

```ts
function GroupHeader(__namedParameters): Element;
```

GroupHeader renders a collapsible header for a group.
Renders as a standalone div that floats above the group's table.

#### Parameters

| Parameter | Type |
| ------ | ------ |
| `__namedParameters` | [`GroupHeaderProps`](#groupheaderprops) |

#### Returns

`Element`

***

### MultiSelectCell()

```ts
function MultiSelectCell(__namedParameters): Element;
```

#### Parameters

| Parameter | Type |
| ------ | ------ |
| `__namedParameters` | [`MultiSelectCellProps`](#multiselectcellprops) |

#### Returns

`Element`

***

### NumberCell()

```ts
function NumberCell(__namedParameters): Element;
```

#### Parameters

| Parameter | Type |
| ------ | ------ |
| `__namedParameters` | [`NumberCellProps`](#numbercellprops) |

#### Returns

`Element`

***

### RelationCell()

```ts
function RelationCell(__namedParameters): Element;
```

#### Parameters

| Parameter | Type |
| ------ | ------ |
| `__namedParameters` | [`RelationCellProps`](#relationcellprops) |

#### Returns

`Element`

***

### RelationPicker()

```ts
function RelationPicker(__namedParameters): ReactPortal;
```

#### Parameters

| Parameter | Type |
| ------ | ------ |
| `__namedParameters` | [`RelationPickerProps`](#relationpickerprops) |

#### Returns

`ReactPortal`

***

### RowDetailPanel()

```ts
function RowDetailPanel(__namedParameters): Element | null;
```

#### Parameters

| Parameter | Type |
| ------ | ------ |
| `__namedParameters` | [`RowDetailPanelProps`](#rowdetailpanelprops) |

#### Returns

`Element` \| `null`

***

### SearchBar()

```ts
function SearchBar(__namedParameters): Element;
```

#### Parameters

| Parameter | Type |
| ------ | ------ |
| `__namedParameters` | [`SearchBarProps`](#searchbarprops) |

#### Returns

`Element`

***

### SelectCell()

```ts
function SelectCell(__namedParameters): Element;
```

#### Parameters

| Parameter | Type |
| ------ | ------ |
| `__namedParameters` | [`SelectCellProps`](#selectcellprops) |

#### Returns

`Element`

***

### TableFooter()

```ts
function TableFooter(__namedParameters): Element;
```

#### Parameters

| Parameter | Type |
| ------ | ------ |
| `__namedParameters` | [`TableFooterProps`](#tablefooterprops) |

#### Returns

`Element`

***

### TableView()

```ts
function TableView(__namedParameters): Element;
```

#### Parameters

| Parameter | Type |
| ------ | ------ |
| `__namedParameters` | [`TableViewProps`](#tableviewprops) |

#### Returns

`Element`

***

### TextCell()

```ts
function TextCell(__namedParameters): Element;
```

#### Parameters

| Parameter | Type |
| ------ | ------ |
| `__namedParameters` | [`TextCellProps`](#textcellprops) |

#### Returns

`Element`

***

### TimestampCell()

```ts
function TimestampCell(__namedParameters): Element;
```

#### Parameters

| Parameter | Type |
| ------ | ------ |
| `__namedParameters` | [`TimestampCellProps`](#timestampcellprops) |

#### Returns

`Element`

***

### UrlCell()

```ts
function UrlCell(__namedParameters): Element;
```

#### Parameters

| Parameter | Type |
| ------ | ------ |
| `__namedParameters` | [`UrlCellProps`](#urlcellprops) |

#### Returns

`Element`

***

### useActions()

```ts
function useActions(): DataTableActions | undefined;
```

#### Returns

[`DataTableActions`](#datatableactions) \| `undefined`

***

### useColumns()

```ts
function useColumns(__namedParameters): UseColumnsResult;
```

#### Parameters

| Parameter | Type |
| ------ | ------ |
| `__namedParameters` | [`UseColumnsOptions`](#usecolumnsoptions) |

#### Returns

[`UseColumnsResult`](#usecolumnsresult)

***

### useDataTableContext()

```ts
function useDataTableContext(): DataTableContextValue;
```

#### Returns

[`DataTableContextValue`](#datatablecontextvalue)

***

### useDbAdapter()

```ts
function useDbAdapter(): DatabaseAdapter | undefined;
```

#### Returns

[`DatabaseAdapter`](/data-table/sdk/reference/data-table-core#databaseadapter) \| `undefined`

***

### useDragAndDrop()

```ts
function useDragAndDrop(__namedParameters): UseDragAndDropResult;
```

#### Parameters

| Parameter | Type |
| ------ | ------ |
| `__namedParameters` | [`UseDragAndDropOptions`](#usedraganddropoptions) |

#### Returns

[`UseDragAndDropResult`](#usedraganddropresult)

***

### useFileAdapter()

```ts
function useFileAdapter(): FileStorageAdapter;
```

#### Returns

[`FileStorageAdapter`](/data-table/sdk/reference/data-table-core#filestorageadapter)

***

### useGrouping()

```ts
function useGrouping(__namedParameters): UseGroupingResult;
```

Hook to group rows by a specified column

#### Parameters

| Parameter | Type |
| ------ | ------ |
| `__namedParameters` | [`UseGroupingOptions`](#usegroupingoptions) |

#### Returns

[`UseGroupingResult`](#usegroupingresult)

***

### useInitialData()

```ts
function useInitialData(): InitialTableData | undefined;
```

#### Returns

[`InitialTableData`](#initialtabledata) \| `undefined`

***

### useRows()

```ts
function useRows(__namedParameters): UseRowsResult;
```

#### Parameters

| Parameter | Type |
| ------ | ------ |
| `__namedParameters` | [`UseRowsOptions`](#userowsoptions) |

#### Returns

[`UseRowsResult`](#userowsresult)

***

### useTable()

```ts
function useTable(__namedParameters): UseTableResult;
```

#### Parameters

| Parameter | Type |
| ------ | ------ |
| `__namedParameters` | [`UseTableOptions`](#usetableoptions) |

#### Returns

[`UseTableResult`](#usetableresult)

***

### useTables()

```ts
function useTables(): UseTablesResult;
```

#### Returns

[`UseTablesResult`](#usetablesresult)

***

### useTableSearch()

```ts
function useTableSearch(rows, columns): object;
```

#### Parameters

| Parameter | Type |
| ------ | ------ |
| `rows` | [`Row`](/data-table/sdk/reference/data-table-core#row)[] |
| `columns` | [`Column`](/data-table/sdk/reference/data-table-core#column)[] |

#### Returns

`object`

| Name | Type |
| ------ | ------ |
| `clearSearch()` | () => `void` |
| `filteredRows` | [`Row`](/data-table/sdk/reference/data-table-core#row)[] |
| `isSearching` | `boolean` |
| `resultCount` | `number` \| `null` |
| `searchTerm` | `string` |
| `setSearchTerm` | `Dispatch`\<`SetStateAction`\<`string`\>\> |

***

### useViews()

```ts
function useViews(__namedParameters): UseViewsResult;
```

#### Parameters

| Parameter | Type |
| ------ | ------ |
| `__namedParameters` | [`UseViewsOptions`](#useviewsoptions) |

#### Returns

[`UseViewsResult`](#useviewsresult)

***

### useWorkspaceId()

```ts
function useWorkspaceId(): string;
```

#### Returns

`string`

***

### valueForGroupMove()

```ts
function valueForGroupMove(
   columnType, 
   currentValue, 
   sourceKey, 
   targetKey
): 
  | {
  value: string | number | boolean | string[] | null;
}
  | null;
```

The cell value that moves a row from the group `sourceKey` into the group
`targetKey`. Returns null when the move changes nothing or the column type
cannot be written from a group key.

A multi-select row sits in one group per option, so moving it swaps the option
of the group it was dragged out of for the target's and keeps its other options.

#### Parameters

| Parameter | Type |
| ------ | ------ |
| `columnType` | `string` |
| `currentValue` | `unknown` |
| `sourceKey` | `string` |
| `targetKey` | `string` |

#### Returns

  \| \{
  `value`: `string` \| `number` \| `boolean` \| `string`[] \| `null`;
\}
  \| `null`

***

### ViewSwitcher()

```ts
function ViewSwitcher(__namedParameters): Element;
```

#### Parameters

| Parameter | Type |
| ------ | ------ |
| `__namedParameters` | [`ViewSwitcherProps`](#viewswitcherprops) |

#### Returns

`Element`

## References

### CellValue

Re-exports [CellValue](/data-table/sdk/reference/data-table-core#cellvalue)

***

### Column

Re-exports [Column](/data-table/sdk/reference/data-table-core#column)

***

### ColumnConfig

Re-exports [ColumnConfig](/data-table/sdk/reference/data-table-core#columnconfig)

***

### ColumnType

Re-exports [ColumnType](/data-table/sdk/reference/data-table-core#columntype)

***

### CreateColumnInput

Re-exports [CreateColumnInput](/data-table/sdk/reference/data-table-core#createcolumninput)

***

### CreateRowInput

Re-exports [CreateRowInput](/data-table/sdk/reference/data-table-core#createrowinput)

***

### CreateTableInput

Re-exports [CreateTableInput](/data-table/sdk/reference/data-table-core#createtableinput)

***

### FileReference

Re-exports [FileReference](/data-table/sdk/reference/data-table-core#filereference)

***

### FilterOperator

Re-exports [FilterOperator](/data-table/sdk/reference/data-table-core#filteroperator)

***

### GroupConfig

Re-exports [GroupConfig](/data-table/sdk/reference/data-table-core#groupconfig)

***

### QueryFilter

Re-exports [QueryFilter](/data-table/sdk/reference/data-table-core#queryfilter)

***

### QueryOptions

Re-exports [QueryOptions](/data-table/sdk/reference/data-table-core#queryoptions)

***

### QueryResult

Re-exports [QueryResult](/data-table/sdk/reference/data-table-core#queryresult)

***

### QuerySort

Re-exports [QuerySort](/data-table/sdk/reference/data-table-core#querysort)

***

### Row

Re-exports [Row](/data-table/sdk/reference/data-table-core#row)

***

### SelectOption

Re-exports [SelectOption](/data-table/sdk/reference/data-table-core#selectoption)

***

### SubItemsConfig

Re-exports [SubItemsConfig](/data-table/sdk/reference/data-table-core#subitemsconfig)

***

### Table

Re-exports [Table](/data-table/sdk/reference/data-table-core#table)

***

### UpdateColumnInput

Re-exports [UpdateColumnInput](/data-table/sdk/reference/data-table-core#updatecolumninput)

***

### UpdateTableInput

Re-exports [UpdateTableInput](/data-table/sdk/reference/data-table-core#updatetableinput)
