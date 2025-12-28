# EventReasonsLogApi

All URIs are relative to *http://localhost*

| Method | HTTP request | Description |
|------------- | ------------- | -------------|
| [**eventReasonsLogCreateItem**](EventReasonsLogApi.md#eventreasonslogcreateitem) | **POST** /api/v1/eventreasonslog/ | Create Item |
| [**eventReasonsLogCreateItem_0**](EventReasonsLogApi.md#eventreasonslogcreateitem_0) | **POST** /api/v1/eventreasonslog/ | Create Item |
| [**eventReasonsLogDeleteItem**](EventReasonsLogApi.md#eventreasonslogdeleteitem) | **DELETE** /api/v1/eventreasonslog/{item_id} | Delete Item |
| [**eventReasonsLogDeleteItem_0**](EventReasonsLogApi.md#eventreasonslogdeleteitem_0) | **DELETE** /api/v1/eventreasonslog/{item_id} | Delete Item |
| [**eventReasonsLogGetSchema**](EventReasonsLogApi.md#eventreasonsloggetschema) | **GET** /api/v1/eventreasonslog/schema | Get Schema |
| [**eventReasonsLogGetSchema_0**](EventReasonsLogApi.md#eventreasonsloggetschema_0) | **GET** /api/v1/eventreasonslog/schema | Get Schema |
| [**eventReasonsLogReadItem**](EventReasonsLogApi.md#eventreasonslogreaditem) | **GET** /api/v1/eventreasonslog/{item_id} | Read Item |
| [**eventReasonsLogReadItem_0**](EventReasonsLogApi.md#eventreasonslogreaditem_0) | **GET** /api/v1/eventreasonslog/{item_id} | Read Item |
| [**eventReasonsLogReadItems**](EventReasonsLogApi.md#eventreasonslogreaditems) | **GET** /api/v1/eventreasonslog/ | Read Items |
| [**eventReasonsLogReadItems_0**](EventReasonsLogApi.md#eventreasonslogreaditems_0) | **GET** /api/v1/eventreasonslog/ | Read Items |
| [**eventReasonsLogUpdateItem**](EventReasonsLogApi.md#eventreasonslogupdateitem) | **PATCH** /api/v1/eventreasonslog/{item_id} | Update Item |
| [**eventReasonsLogUpdateItem_0**](EventReasonsLogApi.md#eventreasonslogupdateitem_0) | **PATCH** /api/v1/eventreasonslog/{item_id} | Update Item |



## eventReasonsLogCreateItem

> EventReasonsLog eventReasonsLogCreateItem(eventReasonsLog)

Create Item

### Example

```ts
import {
  Configuration,
  EventReasonsLogApi,
} from '';
import type { EventReasonsLogCreateItemRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure OAuth2 access token for authorization: OAuth2PasswordBearer password
    accessToken: "YOUR ACCESS TOKEN",
  });
  const api = new EventReasonsLogApi(config);

  const body = {
    // EventReasonsLog
    eventReasonsLog: ...,
  } satisfies EventReasonsLogCreateItemRequest;

  try {
    const data = await api.eventReasonsLogCreateItem(body);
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
| **eventReasonsLog** | [EventReasonsLog](EventReasonsLog.md) |  | |

### Return type

[**EventReasonsLog**](EventReasonsLog.md)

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


## eventReasonsLogCreateItem_0

> EventReasonsLog eventReasonsLogCreateItem_0(eventReasonsLog)

Create Item

### Example

```ts
import {
  Configuration,
  EventReasonsLogApi,
} from '';
import type { EventReasonsLogCreateItem0Request } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure OAuth2 access token for authorization: OAuth2PasswordBearer password
    accessToken: "YOUR ACCESS TOKEN",
  });
  const api = new EventReasonsLogApi(config);

  const body = {
    // EventReasonsLog
    eventReasonsLog: ...,
  } satisfies EventReasonsLogCreateItem0Request;

  try {
    const data = await api.eventReasonsLogCreateItem_0(body);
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
| **eventReasonsLog** | [EventReasonsLog](EventReasonsLog.md) |  | |

### Return type

[**EventReasonsLog**](EventReasonsLog.md)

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


## eventReasonsLogDeleteItem

> any eventReasonsLogDeleteItem(itemId)

Delete Item

### Example

```ts
import {
  Configuration,
  EventReasonsLogApi,
} from '';
import type { EventReasonsLogDeleteItemRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure OAuth2 access token for authorization: OAuth2PasswordBearer password
    accessToken: "YOUR ACCESS TOKEN",
  });
  const api = new EventReasonsLogApi(config);

  const body = {
    // ItemId
    itemId: ...,
  } satisfies EventReasonsLogDeleteItemRequest;

  try {
    const data = await api.eventReasonsLogDeleteItem(body);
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


## eventReasonsLogDeleteItem_0

> any eventReasonsLogDeleteItem_0(itemId)

Delete Item

### Example

```ts
import {
  Configuration,
  EventReasonsLogApi,
} from '';
import type { EventReasonsLogDeleteItem0Request } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure OAuth2 access token for authorization: OAuth2PasswordBearer password
    accessToken: "YOUR ACCESS TOKEN",
  });
  const api = new EventReasonsLogApi(config);

  const body = {
    // ItemId
    itemId: ...,
  } satisfies EventReasonsLogDeleteItem0Request;

  try {
    const data = await api.eventReasonsLogDeleteItem_0(body);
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


## eventReasonsLogGetSchema

> any eventReasonsLogGetSchema()

Get Schema

### Example

```ts
import {
  Configuration,
  EventReasonsLogApi,
} from '';
import type { EventReasonsLogGetSchemaRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure OAuth2 access token for authorization: OAuth2PasswordBearer password
    accessToken: "YOUR ACCESS TOKEN",
  });
  const api = new EventReasonsLogApi(config);

  try {
    const data = await api.eventReasonsLogGetSchema();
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


## eventReasonsLogGetSchema_0

> any eventReasonsLogGetSchema_0()

Get Schema

### Example

```ts
import {
  Configuration,
  EventReasonsLogApi,
} from '';
import type { EventReasonsLogGetSchema0Request } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure OAuth2 access token for authorization: OAuth2PasswordBearer password
    accessToken: "YOUR ACCESS TOKEN",
  });
  const api = new EventReasonsLogApi(config);

  try {
    const data = await api.eventReasonsLogGetSchema_0();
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


## eventReasonsLogReadItem

> EventReasonsLog eventReasonsLogReadItem(itemId)

Read Item

### Example

```ts
import {
  Configuration,
  EventReasonsLogApi,
} from '';
import type { EventReasonsLogReadItemRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure OAuth2 access token for authorization: OAuth2PasswordBearer password
    accessToken: "YOUR ACCESS TOKEN",
  });
  const api = new EventReasonsLogApi(config);

  const body = {
    // ItemId
    itemId: ...,
  } satisfies EventReasonsLogReadItemRequest;

  try {
    const data = await api.eventReasonsLogReadItem(body);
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

[**EventReasonsLog**](EventReasonsLog.md)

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


## eventReasonsLogReadItem_0

> EventReasonsLog eventReasonsLogReadItem_0(itemId)

Read Item

### Example

```ts
import {
  Configuration,
  EventReasonsLogApi,
} from '';
import type { EventReasonsLogReadItem0Request } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure OAuth2 access token for authorization: OAuth2PasswordBearer password
    accessToken: "YOUR ACCESS TOKEN",
  });
  const api = new EventReasonsLogApi(config);

  const body = {
    // ItemId
    itemId: ...,
  } satisfies EventReasonsLogReadItem0Request;

  try {
    const data = await api.eventReasonsLogReadItem_0(body);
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

[**EventReasonsLog**](EventReasonsLog.md)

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


## eventReasonsLogReadItems

> PaginatedEventReasonsLogResponse eventReasonsLogReadItems(page, size, search, sort)

Read Items

### Example

```ts
import {
  Configuration,
  EventReasonsLogApi,
} from '';
import type { EventReasonsLogReadItemsRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure OAuth2 access token for authorization: OAuth2PasswordBearer password
    accessToken: "YOUR ACCESS TOKEN",
  });
  const api = new EventReasonsLogApi(config);

  const body = {
    // number | Page number (optional)
    page: 56,
    // number | Items per page (optional)
    size: 56,
    // string | Global search term (optional)
    search: search_example,
    // string | Comma-separated sort fields (e.g. name,-age) (optional)
    sort: sort_example,
  } satisfies EventReasonsLogReadItemsRequest;

  try {
    const data = await api.eventReasonsLogReadItems(body);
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

[**PaginatedEventReasonsLogResponse**](PaginatedEventReasonsLogResponse.md)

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


## eventReasonsLogReadItems_0

> PaginatedEventReasonsLogResponse eventReasonsLogReadItems_0(page, size, search, sort)

Read Items

### Example

```ts
import {
  Configuration,
  EventReasonsLogApi,
} from '';
import type { EventReasonsLogReadItems0Request } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure OAuth2 access token for authorization: OAuth2PasswordBearer password
    accessToken: "YOUR ACCESS TOKEN",
  });
  const api = new EventReasonsLogApi(config);

  const body = {
    // number | Page number (optional)
    page: 56,
    // number | Items per page (optional)
    size: 56,
    // string | Global search term (optional)
    search: search_example,
    // string | Comma-separated sort fields (e.g. name,-age) (optional)
    sort: sort_example,
  } satisfies EventReasonsLogReadItems0Request;

  try {
    const data = await api.eventReasonsLogReadItems_0(body);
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

[**PaginatedEventReasonsLogResponse**](PaginatedEventReasonsLogResponse.md)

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


## eventReasonsLogUpdateItem

> EventReasonsLog eventReasonsLogUpdateItem(itemId, eventReasonsLog)

Update Item

### Example

```ts
import {
  Configuration,
  EventReasonsLogApi,
} from '';
import type { EventReasonsLogUpdateItemRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure OAuth2 access token for authorization: OAuth2PasswordBearer password
    accessToken: "YOUR ACCESS TOKEN",
  });
  const api = new EventReasonsLogApi(config);

  const body = {
    // ItemId
    itemId: ...,
    // EventReasonsLog
    eventReasonsLog: ...,
  } satisfies EventReasonsLogUpdateItemRequest;

  try {
    const data = await api.eventReasonsLogUpdateItem(body);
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
| **eventReasonsLog** | [EventReasonsLog](EventReasonsLog.md) |  | |

### Return type

[**EventReasonsLog**](EventReasonsLog.md)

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


## eventReasonsLogUpdateItem_0

> EventReasonsLog eventReasonsLogUpdateItem_0(itemId, eventReasonsLog)

Update Item

### Example

```ts
import {
  Configuration,
  EventReasonsLogApi,
} from '';
import type { EventReasonsLogUpdateItem0Request } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure OAuth2 access token for authorization: OAuth2PasswordBearer password
    accessToken: "YOUR ACCESS TOKEN",
  });
  const api = new EventReasonsLogApi(config);

  const body = {
    // ItemId
    itemId: ...,
    // EventReasonsLog
    eventReasonsLog: ...,
  } satisfies EventReasonsLogUpdateItem0Request;

  try {
    const data = await api.eventReasonsLogUpdateItem_0(body);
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
| **eventReasonsLog** | [EventReasonsLog](EventReasonsLog.md) |  | |

### Return type

[**EventReasonsLog**](EventReasonsLog.md)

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

