# ListAssetParametersApi

All URIs are relative to *http://localhost*

| Method | HTTP request | Description |
|------------- | ------------- | -------------|
| [**listAssetParametersCreateItem**](ListAssetParametersApi.md#listassetparameterscreateitem) | **POST** /api/v1/listassetparameters/ | Create Item |
| [**listAssetParametersCreateItem_0**](ListAssetParametersApi.md#listassetparameterscreateitem_0) | **POST** /api/v1/listassetparameters/ | Create Item |
| [**listAssetParametersDeleteItem**](ListAssetParametersApi.md#listassetparametersdeleteitem) | **DELETE** /api/v1/listassetparameters/{item_id} | Delete Item |
| [**listAssetParametersDeleteItem_0**](ListAssetParametersApi.md#listassetparametersdeleteitem_0) | **DELETE** /api/v1/listassetparameters/{item_id} | Delete Item |
| [**listAssetParametersGetSchema**](ListAssetParametersApi.md#listassetparametersgetschema) | **GET** /api/v1/listassetparameters/schema | Get Schema |
| [**listAssetParametersGetSchema_0**](ListAssetParametersApi.md#listassetparametersgetschema_0) | **GET** /api/v1/listassetparameters/schema | Get Schema |
| [**listAssetParametersReadItem**](ListAssetParametersApi.md#listassetparametersreaditem) | **GET** /api/v1/listassetparameters/{item_id} | Read Item |
| [**listAssetParametersReadItem_0**](ListAssetParametersApi.md#listassetparametersreaditem_0) | **GET** /api/v1/listassetparameters/{item_id} | Read Item |
| [**listAssetParametersReadItems**](ListAssetParametersApi.md#listassetparametersreaditems) | **GET** /api/v1/listassetparameters/ | Read Items |
| [**listAssetParametersReadItems_0**](ListAssetParametersApi.md#listassetparametersreaditems_0) | **GET** /api/v1/listassetparameters/ | Read Items |
| [**listAssetParametersUpdateItem**](ListAssetParametersApi.md#listassetparametersupdateitem) | **PATCH** /api/v1/listassetparameters/{item_id} | Update Item |
| [**listAssetParametersUpdateItem_0**](ListAssetParametersApi.md#listassetparametersupdateitem_0) | **PATCH** /api/v1/listassetparameters/{item_id} | Update Item |



## listAssetParametersCreateItem

> ListAssetParameters listAssetParametersCreateItem(listAssetParameters)

Create Item

### Example

```ts
import {
  Configuration,
  ListAssetParametersApi,
} from '';
import type { ListAssetParametersCreateItemRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure OAuth2 access token for authorization: OAuth2PasswordBearer password
    accessToken: "YOUR ACCESS TOKEN",
  });
  const api = new ListAssetParametersApi(config);

  const body = {
    // ListAssetParameters
    listAssetParameters: ...,
  } satisfies ListAssetParametersCreateItemRequest;

  try {
    const data = await api.listAssetParametersCreateItem(body);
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
| **listAssetParameters** | [ListAssetParameters](ListAssetParameters.md) |  | |

### Return type

[**ListAssetParameters**](ListAssetParameters.md)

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


## listAssetParametersCreateItem_0

> ListAssetParameters listAssetParametersCreateItem_0(listAssetParameters)

Create Item

### Example

```ts
import {
  Configuration,
  ListAssetParametersApi,
} from '';
import type { ListAssetParametersCreateItem0Request } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure OAuth2 access token for authorization: OAuth2PasswordBearer password
    accessToken: "YOUR ACCESS TOKEN",
  });
  const api = new ListAssetParametersApi(config);

  const body = {
    // ListAssetParameters
    listAssetParameters: ...,
  } satisfies ListAssetParametersCreateItem0Request;

  try {
    const data = await api.listAssetParametersCreateItem_0(body);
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
| **listAssetParameters** | [ListAssetParameters](ListAssetParameters.md) |  | |

### Return type

[**ListAssetParameters**](ListAssetParameters.md)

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


## listAssetParametersDeleteItem

> any listAssetParametersDeleteItem(itemId)

Delete Item

### Example

```ts
import {
  Configuration,
  ListAssetParametersApi,
} from '';
import type { ListAssetParametersDeleteItemRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure OAuth2 access token for authorization: OAuth2PasswordBearer password
    accessToken: "YOUR ACCESS TOKEN",
  });
  const api = new ListAssetParametersApi(config);

  const body = {
    // ItemId
    itemId: ...,
  } satisfies ListAssetParametersDeleteItemRequest;

  try {
    const data = await api.listAssetParametersDeleteItem(body);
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


## listAssetParametersDeleteItem_0

> any listAssetParametersDeleteItem_0(itemId)

Delete Item

### Example

```ts
import {
  Configuration,
  ListAssetParametersApi,
} from '';
import type { ListAssetParametersDeleteItem0Request } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure OAuth2 access token for authorization: OAuth2PasswordBearer password
    accessToken: "YOUR ACCESS TOKEN",
  });
  const api = new ListAssetParametersApi(config);

  const body = {
    // ItemId
    itemId: ...,
  } satisfies ListAssetParametersDeleteItem0Request;

  try {
    const data = await api.listAssetParametersDeleteItem_0(body);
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


## listAssetParametersGetSchema

> any listAssetParametersGetSchema()

Get Schema

### Example

```ts
import {
  Configuration,
  ListAssetParametersApi,
} from '';
import type { ListAssetParametersGetSchemaRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure OAuth2 access token for authorization: OAuth2PasswordBearer password
    accessToken: "YOUR ACCESS TOKEN",
  });
  const api = new ListAssetParametersApi(config);

  try {
    const data = await api.listAssetParametersGetSchema();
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


## listAssetParametersGetSchema_0

> any listAssetParametersGetSchema_0()

Get Schema

### Example

```ts
import {
  Configuration,
  ListAssetParametersApi,
} from '';
import type { ListAssetParametersGetSchema0Request } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure OAuth2 access token for authorization: OAuth2PasswordBearer password
    accessToken: "YOUR ACCESS TOKEN",
  });
  const api = new ListAssetParametersApi(config);

  try {
    const data = await api.listAssetParametersGetSchema_0();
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


## listAssetParametersReadItem

> ListAssetParameters listAssetParametersReadItem(itemId)

Read Item

### Example

```ts
import {
  Configuration,
  ListAssetParametersApi,
} from '';
import type { ListAssetParametersReadItemRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure OAuth2 access token for authorization: OAuth2PasswordBearer password
    accessToken: "YOUR ACCESS TOKEN",
  });
  const api = new ListAssetParametersApi(config);

  const body = {
    // ItemId
    itemId: ...,
  } satisfies ListAssetParametersReadItemRequest;

  try {
    const data = await api.listAssetParametersReadItem(body);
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

[**ListAssetParameters**](ListAssetParameters.md)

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


## listAssetParametersReadItem_0

> ListAssetParameters listAssetParametersReadItem_0(itemId)

Read Item

### Example

```ts
import {
  Configuration,
  ListAssetParametersApi,
} from '';
import type { ListAssetParametersReadItem0Request } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure OAuth2 access token for authorization: OAuth2PasswordBearer password
    accessToken: "YOUR ACCESS TOKEN",
  });
  const api = new ListAssetParametersApi(config);

  const body = {
    // ItemId
    itemId: ...,
  } satisfies ListAssetParametersReadItem0Request;

  try {
    const data = await api.listAssetParametersReadItem_0(body);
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

[**ListAssetParameters**](ListAssetParameters.md)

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


## listAssetParametersReadItems

> PaginatedListAssetParametersResponse listAssetParametersReadItems(page, size, search, sort)

Read Items

### Example

```ts
import {
  Configuration,
  ListAssetParametersApi,
} from '';
import type { ListAssetParametersReadItemsRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure OAuth2 access token for authorization: OAuth2PasswordBearer password
    accessToken: "YOUR ACCESS TOKEN",
  });
  const api = new ListAssetParametersApi(config);

  const body = {
    // number | Page number (optional)
    page: 56,
    // number | Items per page (optional)
    size: 56,
    // string | Global search term (optional)
    search: search_example,
    // string | Comma-separated sort fields (e.g. name,-age) (optional)
    sort: sort_example,
  } satisfies ListAssetParametersReadItemsRequest;

  try {
    const data = await api.listAssetParametersReadItems(body);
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

[**PaginatedListAssetParametersResponse**](PaginatedListAssetParametersResponse.md)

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


## listAssetParametersReadItems_0

> PaginatedListAssetParametersResponse listAssetParametersReadItems_0(page, size, search, sort)

Read Items

### Example

```ts
import {
  Configuration,
  ListAssetParametersApi,
} from '';
import type { ListAssetParametersReadItems0Request } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure OAuth2 access token for authorization: OAuth2PasswordBearer password
    accessToken: "YOUR ACCESS TOKEN",
  });
  const api = new ListAssetParametersApi(config);

  const body = {
    // number | Page number (optional)
    page: 56,
    // number | Items per page (optional)
    size: 56,
    // string | Global search term (optional)
    search: search_example,
    // string | Comma-separated sort fields (e.g. name,-age) (optional)
    sort: sort_example,
  } satisfies ListAssetParametersReadItems0Request;

  try {
    const data = await api.listAssetParametersReadItems_0(body);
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

[**PaginatedListAssetParametersResponse**](PaginatedListAssetParametersResponse.md)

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


## listAssetParametersUpdateItem

> ListAssetParameters listAssetParametersUpdateItem(itemId, listAssetParameters)

Update Item

### Example

```ts
import {
  Configuration,
  ListAssetParametersApi,
} from '';
import type { ListAssetParametersUpdateItemRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure OAuth2 access token for authorization: OAuth2PasswordBearer password
    accessToken: "YOUR ACCESS TOKEN",
  });
  const api = new ListAssetParametersApi(config);

  const body = {
    // ItemId
    itemId: ...,
    // ListAssetParameters
    listAssetParameters: ...,
  } satisfies ListAssetParametersUpdateItemRequest;

  try {
    const data = await api.listAssetParametersUpdateItem(body);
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
| **listAssetParameters** | [ListAssetParameters](ListAssetParameters.md) |  | |

### Return type

[**ListAssetParameters**](ListAssetParameters.md)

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


## listAssetParametersUpdateItem_0

> ListAssetParameters listAssetParametersUpdateItem_0(itemId, listAssetParameters)

Update Item

### Example

```ts
import {
  Configuration,
  ListAssetParametersApi,
} from '';
import type { ListAssetParametersUpdateItem0Request } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure OAuth2 access token for authorization: OAuth2PasswordBearer password
    accessToken: "YOUR ACCESS TOKEN",
  });
  const api = new ListAssetParametersApi(config);

  const body = {
    // ItemId
    itemId: ...,
    // ListAssetParameters
    listAssetParameters: ...,
  } satisfies ListAssetParametersUpdateItem0Request;

  try {
    const data = await api.listAssetParametersUpdateItem_0(body);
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
| **listAssetParameters** | [ListAssetParameters](ListAssetParameters.md) |  | |

### Return type

[**ListAssetParameters**](ListAssetParameters.md)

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

