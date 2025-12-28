# ProcessApi

All URIs are relative to *http://localhost*

| Method | HTTP request | Description |
|------------- | ------------- | -------------|
| [**processCreateItem**](ProcessApi.md#processcreateitem) | **POST** /api/v1/process/ | Create Item |
| [**processCreateItem_0**](ProcessApi.md#processcreateitem_0) | **POST** /api/v1/process/ | Create Item |
| [**processDeleteItem**](ProcessApi.md#processdeleteitem) | **DELETE** /api/v1/process/{item_id} | Delete Item |
| [**processDeleteItem_0**](ProcessApi.md#processdeleteitem_0) | **DELETE** /api/v1/process/{item_id} | Delete Item |
| [**processGetSchema**](ProcessApi.md#processgetschema) | **GET** /api/v1/process/schema | Get Schema |
| [**processGetSchema_0**](ProcessApi.md#processgetschema_0) | **GET** /api/v1/process/schema | Get Schema |
| [**processReadItem**](ProcessApi.md#processreaditem) | **GET** /api/v1/process/{item_id} | Read Item |
| [**processReadItem_0**](ProcessApi.md#processreaditem_0) | **GET** /api/v1/process/{item_id} | Read Item |
| [**processReadItems**](ProcessApi.md#processreaditems) | **GET** /api/v1/process/ | Read Items |
| [**processReadItems_0**](ProcessApi.md#processreaditems_0) | **GET** /api/v1/process/ | Read Items |
| [**processUpdateItem**](ProcessApi.md#processupdateitem) | **PATCH** /api/v1/process/{item_id} | Update Item |
| [**processUpdateItem_0**](ProcessApi.md#processupdateitem_0) | **PATCH** /api/v1/process/{item_id} | Update Item |



## processCreateItem

> Process processCreateItem(process)

Create Item

### Example

```ts
import {
  Configuration,
  ProcessApi,
} from '';
import type { ProcessCreateItemRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure OAuth2 access token for authorization: OAuth2PasswordBearer password
    accessToken: "YOUR ACCESS TOKEN",
  });
  const api = new ProcessApi(config);

  const body = {
    // Process
    process: ...,
  } satisfies ProcessCreateItemRequest;

  try {
    const data = await api.processCreateItem(body);
    console.log(data);
  } catch (error) {
    console.error(error);
  }
}

// Run the test
example().catch(console.error);
```

### Parameters


| Name | Type | Description  | Notes |
|------------- | ------------- | ------------- | -------------|
| **process** | [Process](Process.md) |  | |

### Return type

[**Process**](Process.md)

### Authorization

[OAuth2PasswordBearer password](../README.md#OAuth2PasswordBearer-password)

### HTTP request headers

- **Content-Type**: `application/json`
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Successful Response |  -  |
| **422** | Validation Error |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## processCreateItem_0

> Process processCreateItem_0(process)

Create Item

### Example

```ts
import {
  Configuration,
  ProcessApi,
} from '';
import type { ProcessCreateItem0Request } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure OAuth2 access token for authorization: OAuth2PasswordBearer password
    accessToken: "YOUR ACCESS TOKEN",
  });
  const api = new ProcessApi(config);

  const body = {
    // Process
    process: ...,
  } satisfies ProcessCreateItem0Request;

  try {
    const data = await api.processCreateItem_0(body);
    console.log(data);
  } catch (error) {
    console.error(error);
  }
}

// Run the test
example().catch(console.error);
```

### Parameters


| Name | Type | Description  | Notes |
|------------- | ------------- | ------------- | -------------|
| **process** | [Process](Process.md) |  | |

### Return type

[**Process**](Process.md)

### Authorization

[OAuth2PasswordBearer password](../README.md#OAuth2PasswordBearer-password)

### HTTP request headers

- **Content-Type**: `application/json`
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Successful Response |  -  |
| **422** | Validation Error |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## processDeleteItem

> any processDeleteItem(itemId)

Delete Item

### Example

```ts
import {
  Configuration,
  ProcessApi,
} from '';
import type { ProcessDeleteItemRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure OAuth2 access token for authorization: OAuth2PasswordBearer password
    accessToken: "YOUR ACCESS TOKEN",
  });
  const api = new ProcessApi(config);

  const body = {
    // ItemId
    itemId: ...,
  } satisfies ProcessDeleteItemRequest;

  try {
    const data = await api.processDeleteItem(body);
    console.log(data);
  } catch (error) {
    console.error(error);
  }
}

// Run the test
example().catch(console.error);
```

### Parameters


| Name | Type | Description  | Notes |
|------------- | ------------- | ------------- | -------------|
| **itemId** | [](.md) |  | [Defaults to `undefined`] |

### Return type

**any**

### Authorization

[OAuth2PasswordBearer password](../README.md#OAuth2PasswordBearer-password)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Successful Response |  -  |
| **422** | Validation Error |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## processDeleteItem_0

> any processDeleteItem_0(itemId)

Delete Item

### Example

```ts
import {
  Configuration,
  ProcessApi,
} from '';
import type { ProcessDeleteItem0Request } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure OAuth2 access token for authorization: OAuth2PasswordBearer password
    accessToken: "YOUR ACCESS TOKEN",
  });
  const api = new ProcessApi(config);

  const body = {
    // ItemId
    itemId: ...,
  } satisfies ProcessDeleteItem0Request;

  try {
    const data = await api.processDeleteItem_0(body);
    console.log(data);
  } catch (error) {
    console.error(error);
  }
}

// Run the test
example().catch(console.error);
```

### Parameters


| Name | Type | Description  | Notes |
|------------- | ------------- | ------------- | -------------|
| **itemId** | [](.md) |  | [Defaults to `undefined`] |

### Return type

**any**

### Authorization

[OAuth2PasswordBearer password](../README.md#OAuth2PasswordBearer-password)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Successful Response |  -  |
| **422** | Validation Error |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## processGetSchema

> any processGetSchema()

Get Schema

### Example

```ts
import {
  Configuration,
  ProcessApi,
} from '';
import type { ProcessGetSchemaRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure OAuth2 access token for authorization: OAuth2PasswordBearer password
    accessToken: "YOUR ACCESS TOKEN",
  });
  const api = new ProcessApi(config);

  try {
    const data = await api.processGetSchema();
    console.log(data);
  } catch (error) {
    console.error(error);
  }
}

// Run the test
example().catch(console.error);
```

### Parameters

This endpoint does not need any parameter.

### Return type

**any**

### Authorization

[OAuth2PasswordBearer password](../README.md#OAuth2PasswordBearer-password)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Successful Response |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## processGetSchema_0

> any processGetSchema_0()

Get Schema

### Example

```ts
import {
  Configuration,
  ProcessApi,
} from '';
import type { ProcessGetSchema0Request } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure OAuth2 access token for authorization: OAuth2PasswordBearer password
    accessToken: "YOUR ACCESS TOKEN",
  });
  const api = new ProcessApi(config);

  try {
    const data = await api.processGetSchema_0();
    console.log(data);
  } catch (error) {
    console.error(error);
  }
}

// Run the test
example().catch(console.error);
```

### Parameters

This endpoint does not need any parameter.

### Return type

**any**

### Authorization

[OAuth2PasswordBearer password](../README.md#OAuth2PasswordBearer-password)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Successful Response |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## processReadItem

> Process processReadItem(itemId)

Read Item

### Example

```ts
import {
  Configuration,
  ProcessApi,
} from '';
import type { ProcessReadItemRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure OAuth2 access token for authorization: OAuth2PasswordBearer password
    accessToken: "YOUR ACCESS TOKEN",
  });
  const api = new ProcessApi(config);

  const body = {
    // ItemId
    itemId: ...,
  } satisfies ProcessReadItemRequest;

  try {
    const data = await api.processReadItem(body);
    console.log(data);
  } catch (error) {
    console.error(error);
  }
}

// Run the test
example().catch(console.error);
```

### Parameters


| Name | Type | Description  | Notes |
|------------- | ------------- | ------------- | -------------|
| **itemId** | [](.md) |  | [Defaults to `undefined`] |

### Return type

[**Process**](Process.md)

### Authorization

[OAuth2PasswordBearer password](../README.md#OAuth2PasswordBearer-password)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Successful Response |  -  |
| **422** | Validation Error |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## processReadItem_0

> Process processReadItem_0(itemId)

Read Item

### Example

```ts
import {
  Configuration,
  ProcessApi,
} from '';
import type { ProcessReadItem0Request } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure OAuth2 access token for authorization: OAuth2PasswordBearer password
    accessToken: "YOUR ACCESS TOKEN",
  });
  const api = new ProcessApi(config);

  const body = {
    // ItemId
    itemId: ...,
  } satisfies ProcessReadItem0Request;

  try {
    const data = await api.processReadItem_0(body);
    console.log(data);
  } catch (error) {
    console.error(error);
  }
}

// Run the test
example().catch(console.error);
```

### Parameters


| Name | Type | Description  | Notes |
|------------- | ------------- | ------------- | -------------|
| **itemId** | [](.md) |  | [Defaults to `undefined`] |

### Return type

[**Process**](Process.md)

### Authorization

[OAuth2PasswordBearer password](../README.md#OAuth2PasswordBearer-password)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Successful Response |  -  |
| **422** | Validation Error |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## processReadItems

> PaginatedProcessResponse processReadItems(page, size, search, sort)

Read Items

### Example

```ts
import {
  Configuration,
  ProcessApi,
} from '';
import type { ProcessReadItemsRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure OAuth2 access token for authorization: OAuth2PasswordBearer password
    accessToken: "YOUR ACCESS TOKEN",
  });
  const api = new ProcessApi(config);

  const body = {
    // number | Page number (optional)
    page: 56,
    // number | Items per page (optional)
    size: 56,
    // string | Global search term (optional)
    search: search_example,
    // string | Comma-separated sort fields (e.g. name,-age) (optional)
    sort: sort_example,
  } satisfies ProcessReadItemsRequest;

  try {
    const data = await api.processReadItems(body);
    console.log(data);
  } catch (error) {
    console.error(error);
  }
}

// Run the test
example().catch(console.error);
```

### Parameters


| Name | Type | Description  | Notes |
|------------- | ------------- | ------------- | -------------|
| **page** | `number` | Page number | [Optional] [Defaults to `1`] |
| **size** | `number` | Items per page | [Optional] [Defaults to `10`] |
| **search** | `string` | Global search term | [Optional] [Defaults to `undefined`] |
| **sort** | `string` | Comma-separated sort fields (e.g. name,-age) | [Optional] [Defaults to `undefined`] |

### Return type

[**PaginatedProcessResponse**](PaginatedProcessResponse.md)

### Authorization

[OAuth2PasswordBearer password](../README.md#OAuth2PasswordBearer-password)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Successful Response |  -  |
| **422** | Validation Error |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## processReadItems_0

> PaginatedProcessResponse processReadItems_0(page, size, search, sort)

Read Items

### Example

```ts
import {
  Configuration,
  ProcessApi,
} from '';
import type { ProcessReadItems0Request } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure OAuth2 access token for authorization: OAuth2PasswordBearer password
    accessToken: "YOUR ACCESS TOKEN",
  });
  const api = new ProcessApi(config);

  const body = {
    // number | Page number (optional)
    page: 56,
    // number | Items per page (optional)
    size: 56,
    // string | Global search term (optional)
    search: search_example,
    // string | Comma-separated sort fields (e.g. name,-age) (optional)
    sort: sort_example,
  } satisfies ProcessReadItems0Request;

  try {
    const data = await api.processReadItems_0(body);
    console.log(data);
  } catch (error) {
    console.error(error);
  }
}

// Run the test
example().catch(console.error);
```

### Parameters


| Name | Type | Description  | Notes |
|------------- | ------------- | ------------- | -------------|
| **page** | `number` | Page number | [Optional] [Defaults to `1`] |
| **size** | `number` | Items per page | [Optional] [Defaults to `10`] |
| **search** | `string` | Global search term | [Optional] [Defaults to `undefined`] |
| **sort** | `string` | Comma-separated sort fields (e.g. name,-age) | [Optional] [Defaults to `undefined`] |

### Return type

[**PaginatedProcessResponse**](PaginatedProcessResponse.md)

### Authorization

[OAuth2PasswordBearer password](../README.md#OAuth2PasswordBearer-password)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Successful Response |  -  |
| **422** | Validation Error |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## processUpdateItem

> Process processUpdateItem(itemId, process)

Update Item

### Example

```ts
import {
  Configuration,
  ProcessApi,
} from '';
import type { ProcessUpdateItemRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure OAuth2 access token for authorization: OAuth2PasswordBearer password
    accessToken: "YOUR ACCESS TOKEN",
  });
  const api = new ProcessApi(config);

  const body = {
    // ItemId
    itemId: ...,
    // Process
    process: ...,
  } satisfies ProcessUpdateItemRequest;

  try {
    const data = await api.processUpdateItem(body);
    console.log(data);
  } catch (error) {
    console.error(error);
  }
}

// Run the test
example().catch(console.error);
```

### Parameters


| Name | Type | Description  | Notes |
|------------- | ------------- | ------------- | -------------|
| **itemId** | [](.md) |  | [Defaults to `undefined`] |
| **process** | [Process](Process.md) |  | |

### Return type

[**Process**](Process.md)

### Authorization

[OAuth2PasswordBearer password](../README.md#OAuth2PasswordBearer-password)

### HTTP request headers

- **Content-Type**: `application/json`
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Successful Response |  -  |
| **422** | Validation Error |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## processUpdateItem_0

> Process processUpdateItem_0(itemId, process)

Update Item

### Example

```ts
import {
  Configuration,
  ProcessApi,
} from '';
import type { ProcessUpdateItem0Request } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure OAuth2 access token for authorization: OAuth2PasswordBearer password
    accessToken: "YOUR ACCESS TOKEN",
  });
  const api = new ProcessApi(config);

  const body = {
    // ItemId
    itemId: ...,
    // Process
    process: ...,
  } satisfies ProcessUpdateItem0Request;

  try {
    const data = await api.processUpdateItem_0(body);
    console.log(data);
  } catch (error) {
    console.error(error);
  }
}

// Run the test
example().catch(console.error);
```

### Parameters


| Name | Type | Description  | Notes |
|------------- | ------------- | ------------- | -------------|
| **itemId** | [](.md) |  | [Defaults to `undefined`] |
| **process** | [Process](Process.md) |  | |

### Return type

[**Process**](Process.md)

### Authorization

[OAuth2PasswordBearer password](../README.md#OAuth2PasswordBearer-password)

### HTTP request headers

- **Content-Type**: `application/json`
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Successful Response |  -  |
| **422** | Validation Error |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)

