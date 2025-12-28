# ProcessOrderApi

All URIs are relative to *http://localhost*

| Method | HTTP request | Description |
|------------- | ------------- | -------------|
| [**processOrderCreateItem**](ProcessOrderApi.md#processordercreateitem) | **POST** /api/v1/processorder/ | Create Item |
| [**processOrderCreateItem_0**](ProcessOrderApi.md#processordercreateitem_0) | **POST** /api/v1/processorder/ | Create Item |
| [**processOrderDeleteItem**](ProcessOrderApi.md#processorderdeleteitem) | **DELETE** /api/v1/processorder/{item_id} | Delete Item |
| [**processOrderDeleteItem_0**](ProcessOrderApi.md#processorderdeleteitem_0) | **DELETE** /api/v1/processorder/{item_id} | Delete Item |
| [**processOrderGetSchema**](ProcessOrderApi.md#processordergetschema) | **GET** /api/v1/processorder/schema | Get Schema |
| [**processOrderGetSchema_0**](ProcessOrderApi.md#processordergetschema_0) | **GET** /api/v1/processorder/schema | Get Schema |
| [**processOrderReadItem**](ProcessOrderApi.md#processorderreaditem) | **GET** /api/v1/processorder/{item_id} | Read Item |
| [**processOrderReadItem_0**](ProcessOrderApi.md#processorderreaditem_0) | **GET** /api/v1/processorder/{item_id} | Read Item |
| [**processOrderReadItems**](ProcessOrderApi.md#processorderreaditems) | **GET** /api/v1/processorder/ | Read Items |
| [**processOrderReadItems_0**](ProcessOrderApi.md#processorderreaditems_0) | **GET** /api/v1/processorder/ | Read Items |
| [**processOrderUpdateItem**](ProcessOrderApi.md#processorderupdateitem) | **PATCH** /api/v1/processorder/{item_id} | Update Item |
| [**processOrderUpdateItem_0**](ProcessOrderApi.md#processorderupdateitem_0) | **PATCH** /api/v1/processorder/{item_id} | Update Item |



## processOrderCreateItem

> ProcessOrderOutput processOrderCreateItem(processOrderInput)

Create Item

### Example

```ts
import {
  Configuration,
  ProcessOrderApi,
} from '';
import type { ProcessOrderCreateItemRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure OAuth2 access token for authorization: OAuth2PasswordBearer password
    accessToken: "YOUR ACCESS TOKEN",
  });
  const api = new ProcessOrderApi(config);

  const body = {
    // ProcessOrderInput
    processOrderInput: ...,
  } satisfies ProcessOrderCreateItemRequest;

  try {
    const data = await api.processOrderCreateItem(body);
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
| **processOrderInput** | [ProcessOrderInput](ProcessOrderInput.md) |  | |

### Return type

[**ProcessOrderOutput**](ProcessOrderOutput.md)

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


## processOrderCreateItem_0

> ProcessOrderOutput processOrderCreateItem_0(processOrderInput)

Create Item

### Example

```ts
import {
  Configuration,
  ProcessOrderApi,
} from '';
import type { ProcessOrderCreateItem0Request } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure OAuth2 access token for authorization: OAuth2PasswordBearer password
    accessToken: "YOUR ACCESS TOKEN",
  });
  const api = new ProcessOrderApi(config);

  const body = {
    // ProcessOrderInput
    processOrderInput: ...,
  } satisfies ProcessOrderCreateItem0Request;

  try {
    const data = await api.processOrderCreateItem_0(body);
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
| **processOrderInput** | [ProcessOrderInput](ProcessOrderInput.md) |  | |

### Return type

[**ProcessOrderOutput**](ProcessOrderOutput.md)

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


## processOrderDeleteItem

> any processOrderDeleteItem(itemId)

Delete Item

### Example

```ts
import {
  Configuration,
  ProcessOrderApi,
} from '';
import type { ProcessOrderDeleteItemRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure OAuth2 access token for authorization: OAuth2PasswordBearer password
    accessToken: "YOUR ACCESS TOKEN",
  });
  const api = new ProcessOrderApi(config);

  const body = {
    // ItemId
    itemId: ...,
  } satisfies ProcessOrderDeleteItemRequest;

  try {
    const data = await api.processOrderDeleteItem(body);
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


## processOrderDeleteItem_0

> any processOrderDeleteItem_0(itemId)

Delete Item

### Example

```ts
import {
  Configuration,
  ProcessOrderApi,
} from '';
import type { ProcessOrderDeleteItem0Request } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure OAuth2 access token for authorization: OAuth2PasswordBearer password
    accessToken: "YOUR ACCESS TOKEN",
  });
  const api = new ProcessOrderApi(config);

  const body = {
    // ItemId
    itemId: ...,
  } satisfies ProcessOrderDeleteItem0Request;

  try {
    const data = await api.processOrderDeleteItem_0(body);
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


## processOrderGetSchema

> any processOrderGetSchema()

Get Schema

### Example

```ts
import {
  Configuration,
  ProcessOrderApi,
} from '';
import type { ProcessOrderGetSchemaRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure OAuth2 access token for authorization: OAuth2PasswordBearer password
    accessToken: "YOUR ACCESS TOKEN",
  });
  const api = new ProcessOrderApi(config);

  try {
    const data = await api.processOrderGetSchema();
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


## processOrderGetSchema_0

> any processOrderGetSchema_0()

Get Schema

### Example

```ts
import {
  Configuration,
  ProcessOrderApi,
} from '';
import type { ProcessOrderGetSchema0Request } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure OAuth2 access token for authorization: OAuth2PasswordBearer password
    accessToken: "YOUR ACCESS TOKEN",
  });
  const api = new ProcessOrderApi(config);

  try {
    const data = await api.processOrderGetSchema_0();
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


## processOrderReadItem

> ProcessOrderOutput processOrderReadItem(itemId)

Read Item

### Example

```ts
import {
  Configuration,
  ProcessOrderApi,
} from '';
import type { ProcessOrderReadItemRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure OAuth2 access token for authorization: OAuth2PasswordBearer password
    accessToken: "YOUR ACCESS TOKEN",
  });
  const api = new ProcessOrderApi(config);

  const body = {
    // ItemId
    itemId: ...,
  } satisfies ProcessOrderReadItemRequest;

  try {
    const data = await api.processOrderReadItem(body);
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

[**ProcessOrderOutput**](ProcessOrderOutput.md)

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


## processOrderReadItem_0

> ProcessOrderOutput processOrderReadItem_0(itemId)

Read Item

### Example

```ts
import {
  Configuration,
  ProcessOrderApi,
} from '';
import type { ProcessOrderReadItem0Request } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure OAuth2 access token for authorization: OAuth2PasswordBearer password
    accessToken: "YOUR ACCESS TOKEN",
  });
  const api = new ProcessOrderApi(config);

  const body = {
    // ItemId
    itemId: ...,
  } satisfies ProcessOrderReadItem0Request;

  try {
    const data = await api.processOrderReadItem_0(body);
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

[**ProcessOrderOutput**](ProcessOrderOutput.md)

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


## processOrderReadItems

> PaginatedProcessOrderResponse processOrderReadItems(page, size, search, sort)

Read Items

### Example

```ts
import {
  Configuration,
  ProcessOrderApi,
} from '';
import type { ProcessOrderReadItemsRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure OAuth2 access token for authorization: OAuth2PasswordBearer password
    accessToken: "YOUR ACCESS TOKEN",
  });
  const api = new ProcessOrderApi(config);

  const body = {
    // number | Page number (optional)
    page: 56,
    // number | Items per page (optional)
    size: 56,
    // string | Global search term (optional)
    search: search_example,
    // string | Comma-separated sort fields (e.g. name,-age) (optional)
    sort: sort_example,
  } satisfies ProcessOrderReadItemsRequest;

  try {
    const data = await api.processOrderReadItems(body);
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

[**PaginatedProcessOrderResponse**](PaginatedProcessOrderResponse.md)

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


## processOrderReadItems_0

> PaginatedProcessOrderResponse processOrderReadItems_0(page, size, search, sort)

Read Items

### Example

```ts
import {
  Configuration,
  ProcessOrderApi,
} from '';
import type { ProcessOrderReadItems0Request } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure OAuth2 access token for authorization: OAuth2PasswordBearer password
    accessToken: "YOUR ACCESS TOKEN",
  });
  const api = new ProcessOrderApi(config);

  const body = {
    // number | Page number (optional)
    page: 56,
    // number | Items per page (optional)
    size: 56,
    // string | Global search term (optional)
    search: search_example,
    // string | Comma-separated sort fields (e.g. name,-age) (optional)
    sort: sort_example,
  } satisfies ProcessOrderReadItems0Request;

  try {
    const data = await api.processOrderReadItems_0(body);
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

[**PaginatedProcessOrderResponse**](PaginatedProcessOrderResponse.md)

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


## processOrderUpdateItem

> ProcessOrderOutput processOrderUpdateItem(itemId, processOrderInput)

Update Item

### Example

```ts
import {
  Configuration,
  ProcessOrderApi,
} from '';
import type { ProcessOrderUpdateItemRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure OAuth2 access token for authorization: OAuth2PasswordBearer password
    accessToken: "YOUR ACCESS TOKEN",
  });
  const api = new ProcessOrderApi(config);

  const body = {
    // ItemId
    itemId: ...,
    // ProcessOrderInput
    processOrderInput: ...,
  } satisfies ProcessOrderUpdateItemRequest;

  try {
    const data = await api.processOrderUpdateItem(body);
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
| **processOrderInput** | [ProcessOrderInput](ProcessOrderInput.md) |  | |

### Return type

[**ProcessOrderOutput**](ProcessOrderOutput.md)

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


## processOrderUpdateItem_0

> ProcessOrderOutput processOrderUpdateItem_0(itemId, processOrderInput)

Update Item

### Example

```ts
import {
  Configuration,
  ProcessOrderApi,
} from '';
import type { ProcessOrderUpdateItem0Request } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure OAuth2 access token for authorization: OAuth2PasswordBearer password
    accessToken: "YOUR ACCESS TOKEN",
  });
  const api = new ProcessOrderApi(config);

  const body = {
    // ItemId
    itemId: ...,
    // ProcessOrderInput
    processOrderInput: ...,
  } satisfies ProcessOrderUpdateItem0Request;

  try {
    const data = await api.processOrderUpdateItem_0(body);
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
| **processOrderInput** | [ProcessOrderInput](ProcessOrderInput.md) |  | |

### Return type

[**ProcessOrderOutput**](ProcessOrderOutput.md)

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

