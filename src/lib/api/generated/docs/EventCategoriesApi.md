# EventCategoriesApi

All URIs are relative to *http://localhost*

| Method | HTTP request | Description |
|------------- | ------------- | -------------|
| [**eventCategoriesCreateItem**](EventCategoriesApi.md#eventcategoriescreateitem) | **POST** /api/v1/eventcategories/ | Create Item |
| [**eventCategoriesCreateItem_0**](EventCategoriesApi.md#eventcategoriescreateitem_0) | **POST** /api/v1/eventcategories/ | Create Item |
| [**eventCategoriesDeleteItem**](EventCategoriesApi.md#eventcategoriesdeleteitem) | **DELETE** /api/v1/eventcategories/{item_id} | Delete Item |
| [**eventCategoriesDeleteItem_0**](EventCategoriesApi.md#eventcategoriesdeleteitem_0) | **DELETE** /api/v1/eventcategories/{item_id} | Delete Item |
| [**eventCategoriesGetSchema**](EventCategoriesApi.md#eventcategoriesgetschema) | **GET** /api/v1/eventcategories/schema | Get Schema |
| [**eventCategoriesGetSchema_0**](EventCategoriesApi.md#eventcategoriesgetschema_0) | **GET** /api/v1/eventcategories/schema | Get Schema |
| [**eventCategoriesReadItem**](EventCategoriesApi.md#eventcategoriesreaditem) | **GET** /api/v1/eventcategories/{item_id} | Read Item |
| [**eventCategoriesReadItem_0**](EventCategoriesApi.md#eventcategoriesreaditem_0) | **GET** /api/v1/eventcategories/{item_id} | Read Item |
| [**eventCategoriesReadItems**](EventCategoriesApi.md#eventcategoriesreaditems) | **GET** /api/v1/eventcategories/ | Read Items |
| [**eventCategoriesReadItems_0**](EventCategoriesApi.md#eventcategoriesreaditems_0) | **GET** /api/v1/eventcategories/ | Read Items |
| [**eventCategoriesUpdateItem**](EventCategoriesApi.md#eventcategoriesupdateitem) | **PATCH** /api/v1/eventcategories/{item_id} | Update Item |
| [**eventCategoriesUpdateItem_0**](EventCategoriesApi.md#eventcategoriesupdateitem_0) | **PATCH** /api/v1/eventcategories/{item_id} | Update Item |



## eventCategoriesCreateItem

> EventCategories eventCategoriesCreateItem(eventCategories)

Create Item

### Example

```ts
import {
  Configuration,
  EventCategoriesApi,
} from '';
import type { EventCategoriesCreateItemRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure OAuth2 access token for authorization: OAuth2PasswordBearer password
    accessToken: "YOUR ACCESS TOKEN",
  });
  const api = new EventCategoriesApi(config);

  const body = {
    // EventCategories
    eventCategories: ...,
  } satisfies EventCategoriesCreateItemRequest;

  try {
    const data = await api.eventCategoriesCreateItem(body);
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
| **eventCategories** | [EventCategories](EventCategories.md) |  | |

### Return type

[**EventCategories**](EventCategories.md)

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


## eventCategoriesCreateItem_0

> EventCategories eventCategoriesCreateItem_0(eventCategories)

Create Item

### Example

```ts
import {
  Configuration,
  EventCategoriesApi,
} from '';
import type { EventCategoriesCreateItem0Request } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure OAuth2 access token for authorization: OAuth2PasswordBearer password
    accessToken: "YOUR ACCESS TOKEN",
  });
  const api = new EventCategoriesApi(config);

  const body = {
    // EventCategories
    eventCategories: ...,
  } satisfies EventCategoriesCreateItem0Request;

  try {
    const data = await api.eventCategoriesCreateItem_0(body);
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
| **eventCategories** | [EventCategories](EventCategories.md) |  | |

### Return type

[**EventCategories**](EventCategories.md)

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


## eventCategoriesDeleteItem

> any eventCategoriesDeleteItem(itemId)

Delete Item

### Example

```ts
import {
  Configuration,
  EventCategoriesApi,
} from '';
import type { EventCategoriesDeleteItemRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure OAuth2 access token for authorization: OAuth2PasswordBearer password
    accessToken: "YOUR ACCESS TOKEN",
  });
  const api = new EventCategoriesApi(config);

  const body = {
    // ItemId
    itemId: ...,
  } satisfies EventCategoriesDeleteItemRequest;

  try {
    const data = await api.eventCategoriesDeleteItem(body);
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


## eventCategoriesDeleteItem_0

> any eventCategoriesDeleteItem_0(itemId)

Delete Item

### Example

```ts
import {
  Configuration,
  EventCategoriesApi,
} from '';
import type { EventCategoriesDeleteItem0Request } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure OAuth2 access token for authorization: OAuth2PasswordBearer password
    accessToken: "YOUR ACCESS TOKEN",
  });
  const api = new EventCategoriesApi(config);

  const body = {
    // ItemId
    itemId: ...,
  } satisfies EventCategoriesDeleteItem0Request;

  try {
    const data = await api.eventCategoriesDeleteItem_0(body);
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


## eventCategoriesGetSchema

> any eventCategoriesGetSchema()

Get Schema

### Example

```ts
import {
  Configuration,
  EventCategoriesApi,
} from '';
import type { EventCategoriesGetSchemaRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure OAuth2 access token for authorization: OAuth2PasswordBearer password
    accessToken: "YOUR ACCESS TOKEN",
  });
  const api = new EventCategoriesApi(config);

  try {
    const data = await api.eventCategoriesGetSchema();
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


## eventCategoriesGetSchema_0

> any eventCategoriesGetSchema_0()

Get Schema

### Example

```ts
import {
  Configuration,
  EventCategoriesApi,
} from '';
import type { EventCategoriesGetSchema0Request } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure OAuth2 access token for authorization: OAuth2PasswordBearer password
    accessToken: "YOUR ACCESS TOKEN",
  });
  const api = new EventCategoriesApi(config);

  try {
    const data = await api.eventCategoriesGetSchema_0();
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


## eventCategoriesReadItem

> EventCategories eventCategoriesReadItem(itemId)

Read Item

### Example

```ts
import {
  Configuration,
  EventCategoriesApi,
} from '';
import type { EventCategoriesReadItemRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure OAuth2 access token for authorization: OAuth2PasswordBearer password
    accessToken: "YOUR ACCESS TOKEN",
  });
  const api = new EventCategoriesApi(config);

  const body = {
    // ItemId
    itemId: ...,
  } satisfies EventCategoriesReadItemRequest;

  try {
    const data = await api.eventCategoriesReadItem(body);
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

[**EventCategories**](EventCategories.md)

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


## eventCategoriesReadItem_0

> EventCategories eventCategoriesReadItem_0(itemId)

Read Item

### Example

```ts
import {
  Configuration,
  EventCategoriesApi,
} from '';
import type { EventCategoriesReadItem0Request } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure OAuth2 access token for authorization: OAuth2PasswordBearer password
    accessToken: "YOUR ACCESS TOKEN",
  });
  const api = new EventCategoriesApi(config);

  const body = {
    // ItemId
    itemId: ...,
  } satisfies EventCategoriesReadItem0Request;

  try {
    const data = await api.eventCategoriesReadItem_0(body);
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

[**EventCategories**](EventCategories.md)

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


## eventCategoriesReadItems

> PaginatedEventCategoriesResponse eventCategoriesReadItems(page, size, search, sort)

Read Items

### Example

```ts
import {
  Configuration,
  EventCategoriesApi,
} from '';
import type { EventCategoriesReadItemsRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure OAuth2 access token for authorization: OAuth2PasswordBearer password
    accessToken: "YOUR ACCESS TOKEN",
  });
  const api = new EventCategoriesApi(config);

  const body = {
    // number | Page number (optional)
    page: 56,
    // number | Items per page (optional)
    size: 56,
    // string | Global search term (optional)
    search: search_example,
    // string | Comma-separated sort fields (e.g. name,-age) (optional)
    sort: sort_example,
  } satisfies EventCategoriesReadItemsRequest;

  try {
    const data = await api.eventCategoriesReadItems(body);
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

[**PaginatedEventCategoriesResponse**](PaginatedEventCategoriesResponse.md)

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


## eventCategoriesReadItems_0

> PaginatedEventCategoriesResponse eventCategoriesReadItems_0(page, size, search, sort)

Read Items

### Example

```ts
import {
  Configuration,
  EventCategoriesApi,
} from '';
import type { EventCategoriesReadItems0Request } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure OAuth2 access token for authorization: OAuth2PasswordBearer password
    accessToken: "YOUR ACCESS TOKEN",
  });
  const api = new EventCategoriesApi(config);

  const body = {
    // number | Page number (optional)
    page: 56,
    // number | Items per page (optional)
    size: 56,
    // string | Global search term (optional)
    search: search_example,
    // string | Comma-separated sort fields (e.g. name,-age) (optional)
    sort: sort_example,
  } satisfies EventCategoriesReadItems0Request;

  try {
    const data = await api.eventCategoriesReadItems_0(body);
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

[**PaginatedEventCategoriesResponse**](PaginatedEventCategoriesResponse.md)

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


## eventCategoriesUpdateItem

> EventCategories eventCategoriesUpdateItem(itemId, eventCategories)

Update Item

### Example

```ts
import {
  Configuration,
  EventCategoriesApi,
} from '';
import type { EventCategoriesUpdateItemRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure OAuth2 access token for authorization: OAuth2PasswordBearer password
    accessToken: "YOUR ACCESS TOKEN",
  });
  const api = new EventCategoriesApi(config);

  const body = {
    // ItemId
    itemId: ...,
    // EventCategories
    eventCategories: ...,
  } satisfies EventCategoriesUpdateItemRequest;

  try {
    const data = await api.eventCategoriesUpdateItem(body);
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
| **eventCategories** | [EventCategories](EventCategories.md) |  | |

### Return type

[**EventCategories**](EventCategories.md)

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


## eventCategoriesUpdateItem_0

> EventCategories eventCategoriesUpdateItem_0(itemId, eventCategories)

Update Item

### Example

```ts
import {
  Configuration,
  EventCategoriesApi,
} from '';
import type { EventCategoriesUpdateItem0Request } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure OAuth2 access token for authorization: OAuth2PasswordBearer password
    accessToken: "YOUR ACCESS TOKEN",
  });
  const api = new EventCategoriesApi(config);

  const body = {
    // ItemId
    itemId: ...,
    // EventCategories
    eventCategories: ...,
  } satisfies EventCategoriesUpdateItem0Request;

  try {
    const data = await api.eventCategoriesUpdateItem_0(body);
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
| **eventCategories** | [EventCategories](EventCategories.md) |  | |

### Return type

[**EventCategories**](EventCategories.md)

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

