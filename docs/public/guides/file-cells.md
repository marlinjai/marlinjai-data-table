---
title: File cells
description: Let users attach files to a cell and store them in Storage Brain
order: 5
summary: How to add a file column, wire a FileStorageAdapter such as the Storage Brain adapter into the provider, and what to watch for with API keys and file links.
type: documentation
tags: [data-table, files, storage-brain]
projects: [data-table]
---

# File cells

A column of type `file` holds a list of file references. Uploading needs a `FileStorageAdapter` (from `@marlinjai/data-table-core`: `upload`, `delete`, `getUrl`, optional `getMetadata`). Without one, `DataTableProvider` uses `NoopFileAdapter`, whose methods throw "File adapter not configured".

## With Storage Brain

[Storage Brain](module:storage/) is a file storage API. Install the adapter and its SDK (a peer dependency, 0.9.0 or newer):

```bash
npm install @marlinjai/data-table-file-adapter-storage-brain @marlinjai/storage-brain-sdk
```

```tsx
import { StorageBrainFileAdapter } from '@marlinjai/data-table-file-adapter-storage-brain';

const fileAdapter = new StorageBrainFileAdapter({ apiKey, defaultContext: 'default' });

<DataTableProvider dbAdapter={adapter} fileAdapter={fileAdapter} workspaceId="example-workspace">
```

Options: `apiKey` (required), `baseUrl`, `defaultContext` (default `'default'`), `timeout` (default 30000 ms) and `maxRetries` (default 3). `getClient()` returns the underlying Storage Brain client.

Then add a column with `type: 'file'` (its config can set `allowedTypes`, `maxFiles` and `maxSizeBytes`) and pass the upload functions from `useTable` to the grid:

```tsx
const { uploadFile, deleteFile, ...table } = useTable({ tableId });
<TableView {...} onUploadFile={uploadFile} onDeleteFile={deleteFile} />
```

`uploadFile(rowId, columnId, file)` uploads through the file adapter, appends the reference to the row's cell and records it through `dbAdapter.addFileReference` (or the `addFileReference` action). `deleteFile` deletes in the file store, then removes the reference.

## Known limits

- The adapter runs wherever the provider runs. In a browser the `apiKey` is shipped to the browser, so use a key meant for that, or keep the upload on the server.
- File references are stored with the `url` that Storage Brain returns for the file. Storage Brain documents that field as the path of its download endpoint, which needs the API key, and not as a shareable link. `FileCell` uses the stored URL as image source and link target, so previews may not load for people without the key. Check this against your Storage Brain setup before relying on previews.
- After a reload, file cells come back in `row.cells` only if the adapter returns them. The Prisma adapter does when asked with `include: ['files']`, which the hooks send. The memory adapter returns what was written into the cell. The D1 adapter returns no file values in `row.cells`.
