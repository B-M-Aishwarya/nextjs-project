# SubCategoryApi

All URIs are relative to *http://localhost*

| Method | HTTP request | Description |
|------------- | ------------- | -------------|
| [**subCategoryCreateItem**](SubCategoryApi.md#subcategorycreateitem) | **POST** /api/v1/subcategory/ | Create Item |
| [**subCategoryCreateItem_0**](SubCategoryApi.md#subcategorycreateitem_0) | **POST** /api/v1/subcategory/ | Create Item |
| [**subCategoryDeleteItem**](SubCategoryApi.md#subcategorydeleteitem) | **DELETE** /api/v1/subcategory/{item_id} | Delete Item |
| [**subCategoryDeleteItem_0**](SubCategoryApi.md#subcategorydeleteitem_0) | **DELETE** /api/v1/subcategory/{item_id} | Delete Item |
| [**subCategoryGetSchema**](SubCategoryApi.md#subcategorygetschema) | **GET** /api/v1/subcategory/schema | Get Schema |
| [**subCategoryGetSchema_0**](SubCategoryApi.md#subcategorygetschema_0) | **GET** /api/v1/subcategory/schema | Get Schema |
| [**subCategoryReadItem**](SubCategoryApi.md#subcategoryreaditem) | **GET** /api/v1/subcategory/{item_id} | Read Item |
| [**subCategoryReadItem_0**](SubCategoryApi.md#subcategoryreaditem_0) | **GET** /api/v1/subcategory/{item_id} | Read Item |
| [**subCategoryReadItems**](SubCategoryApi.md#subcategoryreaditems) | **GET** /api/v1/subcategory/ | Read Items |
| [**subCategoryReadItems_0**](SubCategoryApi.md#subcategoryreaditems_0) | **GET** /api/v1/subcategory/ | Read Items |
| [**subCategoryUpdateItem**](SubCategoryApi.md#subcategoryupdateitem) | **PATCH** /api/v1/subcategory/{item_id} | Update Item |
| [**subCategoryUpdateItem_0**](SubCategoryApi.md#subcategoryupdateitem_0) | **PATCH** /api/v1/subcategory/{item_id} | Update Item |



## subCategoryCreateItem

> SubCategory subCategoryCreateItem(subCategory)

Create Item

### Example

```ts
import {
  Configuration,
  SubCategoryApi,
} from '';
import type { SubCategoryCreateItemRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure OAuth2 access token for authorization: OAuth2PasswordBearer password
    accessToken: "YOUR ACCESS TOKEN",
  });
  const api = new SubCategoryApi(config);

  const body = {
    // SubCategory
    subCategory: ...,
  } satisfies SubCategoryCreateItemRequest;

  try {
    const data = await api.subCategoryCreateItem(body);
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
| **subCategory** | [SubCategory](SubCategory.md) |  | |

### Return type

[**SubCategory**](SubCategory.md)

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


## subCategoryCreateItem_0

> SubCategory subCategoryCreateItem_0(subCategory)

Create Item

### Example

```ts
import {
  Configuration,
  SubCategoryApi,
} from '';
import type { SubCategoryCreateItem0Request } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure OAuth2 access token for authorization: OAuth2PasswordBearer password
    accessToken: "YOUR ACCESS TOKEN",
  });
  const api = new SubCategoryApi(config);

  const body = {
    // SubCategory
    subCategory: ...,
  } satisfies SubCategoryCreateItem0Request;

  try {
    const data = await api.subCategoryCreateItem_0(body);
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
| **subCategory** | [SubCategory](SubCategory.md) |  | |

### Return type

[**SubCategory**](SubCategory.md)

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


## subCategoryDeleteItem

> any subCategoryDeleteItem(itemId)

Delete Item

### Example

```ts
import {
  Configuration,
  SubCategoryApi,
} from '';
import type { SubCategoryDeleteItemRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure OAuth2 access token for authorization: OAuth2PasswordBearer password
    accessToken: "YOUR ACCESS TOKEN",
  });
  const api = new SubCategoryApi(config);

  const body = {
    // ItemId
    itemId: ...,
  } satisfies SubCategoryDeleteItemRequest;

  try {
    const data = await api.subCategoryDeleteItem(body);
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


## subCategoryDeleteItem_0

> any subCategoryDeleteItem_0(itemId)

Delete Item

### Example

```ts
import {
  Configuration,
  SubCategoryApi,
} from '';
import type { SubCategoryDeleteItem0Request } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure OAuth2 access token for authorization: OAuth2PasswordBearer password
    accessToken: "YOUR ACCESS TOKEN",
  });
  const api = new SubCategoryApi(config);

  const body = {
    // ItemId
    itemId: ...,
  } satisfies SubCategoryDeleteItem0Request;

  try {
    const data = await api.subCategoryDeleteItem_0(body);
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


## subCategoryGetSchema

> any subCategoryGetSchema()

Get Schema

### Example

```ts
import {
  Configuration,
  SubCategoryApi,
} from '';
import type { SubCategoryGetSchemaRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure OAuth2 access token for authorization: OAuth2PasswordBearer password
    accessToken: "YOUR ACCESS TOKEN",
  });
  const api = new SubCategoryApi(config);

  try {
    const data = await api.subCategoryGetSchema();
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


## subCategoryGetSchema_0

> any subCategoryGetSchema_0()

Get Schema

### Example

```ts
import {
  Configuration,
  SubCategoryApi,
} from '';
import type { SubCategoryGetSchema0Request } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure OAuth2 access token for authorization: OAuth2PasswordBearer password
    accessToken: "YOUR ACCESS TOKEN",
  });
  const api = new SubCategoryApi(config);

  try {
    const data = await api.subCategoryGetSchema_0();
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


## subCategoryReadItem

> SubCategory subCategoryReadItem(itemId)

Read Item

### Example

```ts
import {
  Configuration,
  SubCategoryApi,
} from '';
import type { SubCategoryReadItemRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure OAuth2 access token for authorization: OAuth2PasswordBearer password
    accessToken: "YOUR ACCESS TOKEN",
  });
  const api = new SubCategoryApi(config);

  const body = {
    // ItemId
    itemId: ...,
  } satisfies SubCategoryReadItemRequest;

  try {
    const data = await api.subCategoryReadItem(body);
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

[**SubCategory**](SubCategory.md)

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


## subCategoryReadItem_0

> SubCategory subCategoryReadItem_0(itemId)

Read Item

### Example

```ts
import {
  Configuration,
  SubCategoryApi,
} from '';
import type { SubCategoryReadItem0Request } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure OAuth2 access token for authorization: OAuth2PasswordBearer password
    accessToken: "YOUR ACCESS TOKEN",
  });
  const api = new SubCategoryApi(config);

  const body = {
    // ItemId
    itemId: ...,
  } satisfies SubCategoryReadItem0Request;

  try {
    const data = await api.subCategoryReadItem_0(body);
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

[**SubCategory**](SubCategory.md)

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


## subCategoryReadItems

> PaginatedSubCategoryResponse subCategoryReadItems(page, size, search, sort)

Read Items

### Example

```ts
import {
  Configuration,
  SubCategoryApi,
} from '';
import type { SubCategoryReadItemsRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure OAuth2 access token for authorization: OAuth2PasswordBearer password
    accessToken: "YOUR ACCESS TOKEN",
  });
  const api = new SubCategoryApi(config);

  const body = {
    // number | Page number (optional)
    page: 56,
    // number | Items per page (optional)
    size: 56,
    // string | Global search term (optional)
    search: search_example,
    // string | Comma-separated sort fields (e.g. name,-age) (optional)
    sort: sort_example,
  } satisfies SubCategoryReadItemsRequest;

  try {
    const data = await api.subCategoryReadItems(body);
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

[**PaginatedSubCategoryResponse**](PaginatedSubCategoryResponse.md)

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


## subCategoryReadItems_0

> PaginatedSubCategoryResponse subCategoryReadItems_0(page, size, search, sort)

Read Items

### Example

```ts
import {
  Configuration,
  SubCategoryApi,
} from '';
import type { SubCategoryReadItems0Request } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure OAuth2 access token for authorization: OAuth2PasswordBearer password
    accessToken: "YOUR ACCESS TOKEN",
  });
  const api = new SubCategoryApi(config);

  const body = {
    // number | Page number (optional)
    page: 56,
    // number | Items per page (optional)
    size: 56,
    // string | Global search term (optional)
    search: search_example,
    // string | Comma-separated sort fields (e.g. name,-age) (optional)
    sort: sort_example,
  } satisfies SubCategoryReadItems0Request;

  try {
    const data = await api.subCategoryReadItems_0(body);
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

[**PaginatedSubCategoryResponse**](PaginatedSubCategoryResponse.md)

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


## subCategoryUpdateItem

> SubCategory subCategoryUpdateItem(itemId, subCategory)

Update Item

### Example

```ts
import {
  Configuration,
  SubCategoryApi,
} from '';
import type { SubCategoryUpdateItemRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure OAuth2 access token for authorization: OAuth2PasswordBearer password
    accessToken: "YOUR ACCESS TOKEN",
  });
  const api = new SubCategoryApi(config);

  const body = {
    // ItemId
    itemId: ...,
    // SubCategory
    subCategory: ...,
  } satisfies SubCategoryUpdateItemRequest;

  try {
    const data = await api.subCategoryUpdateItem(body);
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
| **subCategory** | [SubCategory](SubCategory.md) |  | |

### Return type

[**SubCategory**](SubCategory.md)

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


## subCategoryUpdateItem_0

> SubCategory subCategoryUpdateItem_0(itemId, subCategory)

Update Item

### Example

```ts
import {
  Configuration,
  SubCategoryApi,
} from '';
import type { SubCategoryUpdateItem0Request } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure OAuth2 access token for authorization: OAuth2PasswordBearer password
    accessToken: "YOUR ACCESS TOKEN",
  });
  const api = new SubCategoryApi(config);

  const body = {
    // ItemId
    itemId: ...,
    // SubCategory
    subCategory: ...,
  } satisfies SubCategoryUpdateItem0Request;

  try {
    const data = await api.subCategoryUpdateItem_0(body);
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
| **subCategory** | [SubCategory](SubCategory.md) |  | |

### Return type

[**SubCategory**](SubCategory.md)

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

