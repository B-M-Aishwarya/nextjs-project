# DynamicUserApi

All URIs are relative to *http://localhost*

| Method | HTTP request | Description |
|------------- | ------------- | -------------|
| [**dynamicUserCreateItem**](DynamicUserApi.md#dynamicusercreateitem) | **POST** /api/v1/dynamicuser/ | Create Item |
| [**dynamicUserCreateItem_0**](DynamicUserApi.md#dynamicusercreateitem_0) | **POST** /api/v1/dynamicuser/ | Create Item |
| [**dynamicUserDeleteItem**](DynamicUserApi.md#dynamicuserdeleteitem) | **DELETE** /api/v1/dynamicuser/{item_id} | Delete Item |
| [**dynamicUserDeleteItem_0**](DynamicUserApi.md#dynamicuserdeleteitem_0) | **DELETE** /api/v1/dynamicuser/{item_id} | Delete Item |
| [**dynamicUserGetSchema**](DynamicUserApi.md#dynamicusergetschema) | **GET** /api/v1/dynamicuser/schema | Get Schema |
| [**dynamicUserGetSchema_0**](DynamicUserApi.md#dynamicusergetschema_0) | **GET** /api/v1/dynamicuser/schema | Get Schema |
| [**dynamicUserReadItem**](DynamicUserApi.md#dynamicuserreaditem) | **GET** /api/v1/dynamicuser/{item_id} | Read Item |
| [**dynamicUserReadItem_0**](DynamicUserApi.md#dynamicuserreaditem_0) | **GET** /api/v1/dynamicuser/{item_id} | Read Item |
| [**dynamicUserReadItems**](DynamicUserApi.md#dynamicuserreaditems) | **GET** /api/v1/dynamicuser/ | Read Items |
| [**dynamicUserReadItems_0**](DynamicUserApi.md#dynamicuserreaditems_0) | **GET** /api/v1/dynamicuser/ | Read Items |
| [**dynamicUserUpdateItem**](DynamicUserApi.md#dynamicuserupdateitem) | **PATCH** /api/v1/dynamicuser/{item_id} | Update Item |
| [**dynamicUserUpdateItem_0**](DynamicUserApi.md#dynamicuserupdateitem_0) | **PATCH** /api/v1/dynamicuser/{item_id} | Update Item |



## dynamicUserCreateItem

> DynamicUser dynamicUserCreateItem(dynamicUser)

Create Item

### Example

```ts
import {
  Configuration,
  DynamicUserApi,
} from '';
import type { DynamicUserCreateItemRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure OAuth2 access token for authorization: OAuth2PasswordBearer password
    accessToken: "YOUR ACCESS TOKEN",
  });
  const api = new DynamicUserApi(config);

  const body = {
    // DynamicUser
    dynamicUser: ...,
  } satisfies DynamicUserCreateItemRequest;

  try {
    const data = await api.dynamicUserCreateItem(body);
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
| **dynamicUser** | [DynamicUser](DynamicUser.md) |  | |

### Return type

[**DynamicUser**](DynamicUser.md)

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


## dynamicUserCreateItem_0

> DynamicUser dynamicUserCreateItem_0(dynamicUser)

Create Item

### Example

```ts
import {
  Configuration,
  DynamicUserApi,
} from '';
import type { DynamicUserCreateItem0Request } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure OAuth2 access token for authorization: OAuth2PasswordBearer password
    accessToken: "YOUR ACCESS TOKEN",
  });
  const api = new DynamicUserApi(config);

  const body = {
    // DynamicUser
    dynamicUser: ...,
  } satisfies DynamicUserCreateItem0Request;

  try {
    const data = await api.dynamicUserCreateItem_0(body);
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
| **dynamicUser** | [DynamicUser](DynamicUser.md) |  | |

### Return type

[**DynamicUser**](DynamicUser.md)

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


## dynamicUserDeleteItem

> any dynamicUserDeleteItem(itemId)

Delete Item

### Example

```ts
import {
  Configuration,
  DynamicUserApi,
} from '';
import type { DynamicUserDeleteItemRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure OAuth2 access token for authorization: OAuth2PasswordBearer password
    accessToken: "YOUR ACCESS TOKEN",
  });
  const api = new DynamicUserApi(config);

  const body = {
    // ItemId
    itemId: ...,
  } satisfies DynamicUserDeleteItemRequest;

  try {
    const data = await api.dynamicUserDeleteItem(body);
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


## dynamicUserDeleteItem_0

> any dynamicUserDeleteItem_0(itemId)

Delete Item

### Example

```ts
import {
  Configuration,
  DynamicUserApi,
} from '';
import type { DynamicUserDeleteItem0Request } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure OAuth2 access token for authorization: OAuth2PasswordBearer password
    accessToken: "YOUR ACCESS TOKEN",
  });
  const api = new DynamicUserApi(config);

  const body = {
    // ItemId
    itemId: ...,
  } satisfies DynamicUserDeleteItem0Request;

  try {
    const data = await api.dynamicUserDeleteItem_0(body);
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


## dynamicUserGetSchema

> any dynamicUserGetSchema()

Get Schema

### Example

```ts
import {
  Configuration,
  DynamicUserApi,
} from '';
import type { DynamicUserGetSchemaRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure OAuth2 access token for authorization: OAuth2PasswordBearer password
    accessToken: "YOUR ACCESS TOKEN",
  });
  const api = new DynamicUserApi(config);

  try {
    const data = await api.dynamicUserGetSchema();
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


## dynamicUserGetSchema_0

> any dynamicUserGetSchema_0()

Get Schema

### Example

```ts
import {
  Configuration,
  DynamicUserApi,
} from '';
import type { DynamicUserGetSchema0Request } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure OAuth2 access token for authorization: OAuth2PasswordBearer password
    accessToken: "YOUR ACCESS TOKEN",
  });
  const api = new DynamicUserApi(config);

  try {
    const data = await api.dynamicUserGetSchema_0();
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


## dynamicUserReadItem

> DynamicUser dynamicUserReadItem(itemId)

Read Item

### Example

```ts
import {
  Configuration,
  DynamicUserApi,
} from '';
import type { DynamicUserReadItemRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure OAuth2 access token for authorization: OAuth2PasswordBearer password
    accessToken: "YOUR ACCESS TOKEN",
  });
  const api = new DynamicUserApi(config);

  const body = {
    // ItemId
    itemId: ...,
  } satisfies DynamicUserReadItemRequest;

  try {
    const data = await api.dynamicUserReadItem(body);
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

[**DynamicUser**](DynamicUser.md)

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


## dynamicUserReadItem_0

> DynamicUser dynamicUserReadItem_0(itemId)

Read Item

### Example

```ts
import {
  Configuration,
  DynamicUserApi,
} from '';
import type { DynamicUserReadItem0Request } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure OAuth2 access token for authorization: OAuth2PasswordBearer password
    accessToken: "YOUR ACCESS TOKEN",
  });
  const api = new DynamicUserApi(config);

  const body = {
    // ItemId
    itemId: ...,
  } satisfies DynamicUserReadItem0Request;

  try {
    const data = await api.dynamicUserReadItem_0(body);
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

[**DynamicUser**](DynamicUser.md)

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


## dynamicUserReadItems

> PaginatedDynamicUserResponse dynamicUserReadItems(page, size, search, sort)

Read Items

### Example

```ts
import {
  Configuration,
  DynamicUserApi,
} from '';
import type { DynamicUserReadItemsRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure OAuth2 access token for authorization: OAuth2PasswordBearer password
    accessToken: "YOUR ACCESS TOKEN",
  });
  const api = new DynamicUserApi(config);

  const body = {
    // number | Page number (optional)
    page: 56,
    // number | Items per page (optional)
    size: 56,
    // string | Global search term (optional)
    search: search_example,
    // string | Comma-separated sort fields (e.g. name,-age) (optional)
    sort: sort_example,
  } satisfies DynamicUserReadItemsRequest;

  try {
    const data = await api.dynamicUserReadItems(body);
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

[**PaginatedDynamicUserResponse**](PaginatedDynamicUserResponse.md)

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


## dynamicUserReadItems_0

> PaginatedDynamicUserResponse dynamicUserReadItems_0(page, size, search, sort)

Read Items

### Example

```ts
import {
  Configuration,
  DynamicUserApi,
} from '';
import type { DynamicUserReadItems0Request } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure OAuth2 access token for authorization: OAuth2PasswordBearer password
    accessToken: "YOUR ACCESS TOKEN",
  });
  const api = new DynamicUserApi(config);

  const body = {
    // number | Page number (optional)
    page: 56,
    // number | Items per page (optional)
    size: 56,
    // string | Global search term (optional)
    search: search_example,
    // string | Comma-separated sort fields (e.g. name,-age) (optional)
    sort: sort_example,
  } satisfies DynamicUserReadItems0Request;

  try {
    const data = await api.dynamicUserReadItems_0(body);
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

[**PaginatedDynamicUserResponse**](PaginatedDynamicUserResponse.md)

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


## dynamicUserUpdateItem

> DynamicUser dynamicUserUpdateItem(itemId, dynamicUser)

Update Item

### Example

```ts
import {
  Configuration,
  DynamicUserApi,
} from '';
import type { DynamicUserUpdateItemRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure OAuth2 access token for authorization: OAuth2PasswordBearer password
    accessToken: "YOUR ACCESS TOKEN",
  });
  const api = new DynamicUserApi(config);

  const body = {
    // ItemId
    itemId: ...,
    // DynamicUser
    dynamicUser: ...,
  } satisfies DynamicUserUpdateItemRequest;

  try {
    const data = await api.dynamicUserUpdateItem(body);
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
| **dynamicUser** | [DynamicUser](DynamicUser.md) |  | |

### Return type

[**DynamicUser**](DynamicUser.md)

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


## dynamicUserUpdateItem_0

> DynamicUser dynamicUserUpdateItem_0(itemId, dynamicUser)

Update Item

### Example

```ts
import {
  Configuration,
  DynamicUserApi,
} from '';
import type { DynamicUserUpdateItem0Request } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure OAuth2 access token for authorization: OAuth2PasswordBearer password
    accessToken: "YOUR ACCESS TOKEN",
  });
  const api = new DynamicUserApi(config);

  const body = {
    // ItemId
    itemId: ...,
    // DynamicUser
    dynamicUser: ...,
  } satisfies DynamicUserUpdateItem0Request;

  try {
    const data = await api.dynamicUserUpdateItem_0(body);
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
| **dynamicUser** | [DynamicUser](DynamicUser.md) |  | |

### Return type

[**DynamicUser**](DynamicUser.md)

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

