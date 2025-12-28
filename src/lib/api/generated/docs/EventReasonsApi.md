# EventReasonsApi

All URIs are relative to *http://localhost*

| Method | HTTP request | Description |
|------------- | ------------- | -------------|
| [**eventReasonsCreateItem**](EventReasonsApi.md#eventreasonscreateitem) | **POST** /api/v1/eventreasons/ | Create Item |
| [**eventReasonsCreateItem_0**](EventReasonsApi.md#eventreasonscreateitem_0) | **POST** /api/v1/eventreasons/ | Create Item |
| [**eventReasonsDeleteItem**](EventReasonsApi.md#eventreasonsdeleteitem) | **DELETE** /api/v1/eventreasons/{item_id} | Delete Item |
| [**eventReasonsDeleteItem_0**](EventReasonsApi.md#eventreasonsdeleteitem_0) | **DELETE** /api/v1/eventreasons/{item_id} | Delete Item |
| [**eventReasonsGetSchema**](EventReasonsApi.md#eventreasonsgetschema) | **GET** /api/v1/eventreasons/schema | Get Schema |
| [**eventReasonsGetSchema_0**](EventReasonsApi.md#eventreasonsgetschema_0) | **GET** /api/v1/eventreasons/schema | Get Schema |
| [**eventReasonsReadItem**](EventReasonsApi.md#eventreasonsreaditem) | **GET** /api/v1/eventreasons/{item_id} | Read Item |
| [**eventReasonsReadItem_0**](EventReasonsApi.md#eventreasonsreaditem_0) | **GET** /api/v1/eventreasons/{item_id} | Read Item |
| [**eventReasonsReadItems**](EventReasonsApi.md#eventreasonsreaditems) | **GET** /api/v1/eventreasons/ | Read Items |
| [**eventReasonsReadItems_0**](EventReasonsApi.md#eventreasonsreaditems_0) | **GET** /api/v1/eventreasons/ | Read Items |
| [**eventReasonsUpdateItem**](EventReasonsApi.md#eventreasonsupdateitem) | **PATCH** /api/v1/eventreasons/{item_id} | Update Item |
| [**eventReasonsUpdateItem_0**](EventReasonsApi.md#eventreasonsupdateitem_0) | **PATCH** /api/v1/eventreasons/{item_id} | Update Item |



## eventReasonsCreateItem

> EventReasons eventReasonsCreateItem(eventReasons)

Create Item

### Example

```ts
import {
  Configuration,
  EventReasonsApi,
} from '';
import type { EventReasonsCreateItemRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure OAuth2 access token for authorization: OAuth2PasswordBearer password
    accessToken: "YOUR ACCESS TOKEN",
  });
  const api = new EventReasonsApi(config);

  const body = {
    // EventReasons
    eventReasons: ...,
  } satisfies EventReasonsCreateItemRequest;

  try {
    const data = await api.eventReasonsCreateItem(body);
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
| **eventReasons** | [EventReasons](EventReasons.md) |  | |

### Return type

[**EventReasons**](EventReasons.md)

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


## eventReasonsCreateItem_0

> EventReasons eventReasonsCreateItem_0(eventReasons)

Create Item

### Example

```ts
import {
  Configuration,
  EventReasonsApi,
} from '';
import type { EventReasonsCreateItem0Request } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure OAuth2 access token for authorization: OAuth2PasswordBearer password
    accessToken: "YOUR ACCESS TOKEN",
  });
  const api = new EventReasonsApi(config);

  const body = {
    // EventReasons
    eventReasons: ...,
  } satisfies EventReasonsCreateItem0Request;

  try {
    const data = await api.eventReasonsCreateItem_0(body);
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
| **eventReasons** | [EventReasons](EventReasons.md) |  | |

### Return type

[**EventReasons**](EventReasons.md)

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


## eventReasonsDeleteItem

> any eventReasonsDeleteItem(itemId)

Delete Item

### Example

```ts
import {
  Configuration,
  EventReasonsApi,
} from '';
import type { EventReasonsDeleteItemRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure OAuth2 access token for authorization: OAuth2PasswordBearer password
    accessToken: "YOUR ACCESS TOKEN",
  });
  const api = new EventReasonsApi(config);

  const body = {
    // ItemId
    itemId: ...,
  } satisfies EventReasonsDeleteItemRequest;

  try {
    const data = await api.eventReasonsDeleteItem(body);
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


## eventReasonsDeleteItem_0

> any eventReasonsDeleteItem_0(itemId)

Delete Item

### Example

```ts
import {
  Configuration,
  EventReasonsApi,
} from '';
import type { EventReasonsDeleteItem0Request } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure OAuth2 access token for authorization: OAuth2PasswordBearer password
    accessToken: "YOUR ACCESS TOKEN",
  });
  const api = new EventReasonsApi(config);

  const body = {
    // ItemId
    itemId: ...,
  } satisfies EventReasonsDeleteItem0Request;

  try {
    const data = await api.eventReasonsDeleteItem_0(body);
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


## eventReasonsGetSchema

> any eventReasonsGetSchema()

Get Schema

### Example

```ts
import {
  Configuration,
  EventReasonsApi,
} from '';
import type { EventReasonsGetSchemaRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure OAuth2 access token for authorization: OAuth2PasswordBearer password
    accessToken: "YOUR ACCESS TOKEN",
  });
  const api = new EventReasonsApi(config);

  try {
    const data = await api.eventReasonsGetSchema();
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


## eventReasonsGetSchema_0

> any eventReasonsGetSchema_0()

Get Schema

### Example

```ts
import {
  Configuration,
  EventReasonsApi,
} from '';
import type { EventReasonsGetSchema0Request } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure OAuth2 access token for authorization: OAuth2PasswordBearer password
    accessToken: "YOUR ACCESS TOKEN",
  });
  const api = new EventReasonsApi(config);

  try {
    const data = await api.eventReasonsGetSchema_0();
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


## eventReasonsReadItem

> EventReasons eventReasonsReadItem(itemId)

Read Item

### Example

```ts
import {
  Configuration,
  EventReasonsApi,
} from '';
import type { EventReasonsReadItemRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure OAuth2 access token for authorization: OAuth2PasswordBearer password
    accessToken: "YOUR ACCESS TOKEN",
  });
  const api = new EventReasonsApi(config);

  const body = {
    // ItemId
    itemId: ...,
  } satisfies EventReasonsReadItemRequest;

  try {
    const data = await api.eventReasonsReadItem(body);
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

[**EventReasons**](EventReasons.md)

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


## eventReasonsReadItem_0

> EventReasons eventReasonsReadItem_0(itemId)

Read Item

### Example

```ts
import {
  Configuration,
  EventReasonsApi,
} from '';
import type { EventReasonsReadItem0Request } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure OAuth2 access token for authorization: OAuth2PasswordBearer password
    accessToken: "YOUR ACCESS TOKEN",
  });
  const api = new EventReasonsApi(config);

  const body = {
    // ItemId
    itemId: ...,
  } satisfies EventReasonsReadItem0Request;

  try {
    const data = await api.eventReasonsReadItem_0(body);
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

[**EventReasons**](EventReasons.md)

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


## eventReasonsReadItems

> PaginatedEventReasonsResponse eventReasonsReadItems(page, size, search, sort)

Read Items

### Example

```ts
import {
  Configuration,
  EventReasonsApi,
} from '';
import type { EventReasonsReadItemsRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure OAuth2 access token for authorization: OAuth2PasswordBearer password
    accessToken: "YOUR ACCESS TOKEN",
  });
  const api = new EventReasonsApi(config);

  const body = {
    // number | Page number (optional)
    page: 56,
    // number | Items per page (optional)
    size: 56,
    // string | Global search term (optional)
    search: search_example,
    // string | Comma-separated sort fields (e.g. name,-age) (optional)
    sort: sort_example,
  } satisfies EventReasonsReadItemsRequest;

  try {
    const data = await api.eventReasonsReadItems(body);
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

[**PaginatedEventReasonsResponse**](PaginatedEventReasonsResponse.md)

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


## eventReasonsReadItems_0

> PaginatedEventReasonsResponse eventReasonsReadItems_0(page, size, search, sort)

Read Items

### Example

```ts
import {
  Configuration,
  EventReasonsApi,
} from '';
import type { EventReasonsReadItems0Request } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure OAuth2 access token for authorization: OAuth2PasswordBearer password
    accessToken: "YOUR ACCESS TOKEN",
  });
  const api = new EventReasonsApi(config);

  const body = {
    // number | Page number (optional)
    page: 56,
    // number | Items per page (optional)
    size: 56,
    // string | Global search term (optional)
    search: search_example,
    // string | Comma-separated sort fields (e.g. name,-age) (optional)
    sort: sort_example,
  } satisfies EventReasonsReadItems0Request;

  try {
    const data = await api.eventReasonsReadItems_0(body);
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

[**PaginatedEventReasonsResponse**](PaginatedEventReasonsResponse.md)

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


## eventReasonsUpdateItem

> EventReasons eventReasonsUpdateItem(itemId, eventReasons)

Update Item

### Example

```ts
import {
  Configuration,
  EventReasonsApi,
} from '';
import type { EventReasonsUpdateItemRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure OAuth2 access token for authorization: OAuth2PasswordBearer password
    accessToken: "YOUR ACCESS TOKEN",
  });
  const api = new EventReasonsApi(config);

  const body = {
    // ItemId
    itemId: ...,
    // EventReasons
    eventReasons: ...,
  } satisfies EventReasonsUpdateItemRequest;

  try {
    const data = await api.eventReasonsUpdateItem(body);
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
| **eventReasons** | [EventReasons](EventReasons.md) |  | |

### Return type

[**EventReasons**](EventReasons.md)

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


## eventReasonsUpdateItem_0

> EventReasons eventReasonsUpdateItem_0(itemId, eventReasons)

Update Item

### Example

```ts
import {
  Configuration,
  EventReasonsApi,
} from '';
import type { EventReasonsUpdateItem0Request } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure OAuth2 access token for authorization: OAuth2PasswordBearer password
    accessToken: "YOUR ACCESS TOKEN",
  });
  const api = new EventReasonsApi(config);

  const body = {
    // ItemId
    itemId: ...,
    // EventReasons
    eventReasons: ...,
  } satisfies EventReasonsUpdateItem0Request;

  try {
    const data = await api.eventReasonsUpdateItem_0(body);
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
| **eventReasons** | [EventReasons](EventReasons.md) |  | |

### Return type

[**EventReasons**](EventReasons.md)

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

