---
title: "@marlinjai/data-table-file-adapter-storage-brain"
description: "Every export of @marlinjai/data-table-file-adapter-storage-brain, generated from its source with TypeDoc"
order: 2
type: documentation
tags: [data-table, sdk, reference, generated]
projects: [data-table]
---

# @marlinjai/data-table-file-adapter-storage-brain

File adapter that stores file cells in Storage Brain.

## Classes

### StorageBrainFileAdapter

File storage adapter implementation using Storage Brain.

Storage Brain is an edge-native file storage service that provides:
- File uploads with progress tracking
- OCR text extraction (via Google Cloud Vision)
- Automatic thumbnail generation
- Image validation and EXIF extraction

#### Example

```typescript
const fileAdapter = new StorageBrainFileAdapter({
  apiKey: process.env.STORAGE_BRAIN_API_KEY,
  defaultContext: 'invoice', // Enable OCR for receipts
});

// Use with DataTableProvider
<DataTableProvider
  dbAdapter={dbAdapter}
  fileAdapter={fileAdapter}
  workspaceId="my-workspace"
>
  ...
</DataTableProvider>
```

#### Implements

- [`FileStorageAdapter`](/data-table/sdk/reference/data-table-core#filestorageadapter)

#### Constructors

##### Constructor

```ts
new StorageBrainFileAdapter(config): StorageBrainFileAdapter;
```

###### Parameters

| Parameter | Type |
| ------ | ------ |
| `config` | [`StorageBrainFileAdapterConfig`](#storagebrainfileadapterconfig) |

###### Returns

[`StorageBrainFileAdapter`](#storagebrainfileadapter)

#### Methods

##### delete()

```ts
delete(fileId): Promise<void>;
```

Delete a file from Storage Brain

###### Parameters

| Parameter | Type |
| ------ | ------ |
| `fileId` | `string` |

###### Returns

`Promise`\<`void`\>

###### Implementation of

[`FileStorageAdapter`](/data-table/sdk/reference/data-table-core#filestorageadapter).[`delete`](/data-table/sdk/reference/data-table-core#delete-1)

##### getClient()

```ts
getClient(): StorageBrain;
```

Get the underlying Storage Brain client for advanced operations

###### Returns

`StorageBrain`

##### getMetadata()

```ts
getMetadata(fileId): Promise<FileMetadata>;
```

Get file metadata including OCR results

###### Parameters

| Parameter | Type |
| ------ | ------ |
| `fileId` | `string` |

###### Returns

`Promise`\<[`FileMetadata`](/data-table/sdk/reference/data-table-core#filemetadata)\>

###### Implementation of

[`FileStorageAdapter`](/data-table/sdk/reference/data-table-core#filestorageadapter).[`getMetadata`](/data-table/sdk/reference/data-table-core#getmetadata)

##### getUrl()

```ts
getUrl(fileId): Promise<string>;
```

Get the file's Storage Brain download path (`/api/v1/files/<id>/download`).

This is not a public URL: it is relative to the Storage Brain API, and the
endpoint answers only with the API key as a Bearer token or with a signed
token in the query. A browser cannot load it as an image `src` or follow it
as a link. For a URL a browser can open, use `getClient().getSignedUrl(fileId)`
(expires) or `getClient().getPermanentUrl(fileId)` (does not expire, revoked
for every file at once when the server's signing secret rotates).

`upload()` returns the same path as `url`, which the React hooks store as
the file reference's `fileUrl`.

###### Parameters

| Parameter | Type |
| ------ | ------ |
| `fileId` | `string` |

###### Returns

`Promise`\<`string`\>

###### Implementation of

[`FileStorageAdapter`](/data-table/sdk/reference/data-table-core#filestorageadapter).[`getUrl`](/data-table/sdk/reference/data-table-core#geturl-1)

##### upload()

```ts
upload(file, options?): Promise<UploadedFile>;
```

Upload a file to Storage Brain

###### Parameters

| Parameter | Type |
| ------ | ------ |
| `file` | `File` \| `Blob` |
| `options?` | [`FileUploadOptions`](/data-table/sdk/reference/data-table-core#fileuploadoptions) |

###### Returns

`Promise`\<[`UploadedFile`](/data-table/sdk/reference/data-table-core#uploadedfile)\>

###### Implementation of

[`FileStorageAdapter`](/data-table/sdk/reference/data-table-core#filestorageadapter).[`upload`](/data-table/sdk/reference/data-table-core#upload-1)

## Interfaces

### StorageBrainFileAdapterConfig

Configuration for the Storage Brain file adapter

#### Properties

| Property | Type | Description |
| ------ | ------ | ------ |
| <a id="property-apikey"></a> `apiKey` | `string` | Storage Brain API key |
| <a id="property-baseurl"></a> `baseUrl?` | `string` | Base URL for the Storage Brain API (optional) |
| <a id="property-defaultcontext"></a> `defaultContext?` | `string` | Default free-form processing context label for uploads (default: 'default'). Recognized server-side contexts include: - 'invoice' - Enables OCR text extraction - 'framer-site' - Enables thumbnail generation - 'newsletter' - Image validation and EXIF extraction - 'default' - Basic validation only |
| <a id="property-maxretries"></a> `maxRetries?` | `number` | Number of retry attempts (default: 3) |
| <a id="property-timeout"></a> `timeout?` | `number` | Request timeout in milliseconds (default: 30000) |
