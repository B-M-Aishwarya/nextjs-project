# ProductionPlanListApi

All URIs are relative to *http://localhost*

| Method | HTTP request | Description |
|------------- | ------------- | -------------|
| [**productionPlanListCreateItem**](ProductionPlanListApi.md#productionplanlistcreateitem) | **POST** /api/v1/productionplanlist/ | Create Item |
| [**productionPlanListCreateItem_0**](ProductionPlanListApi.md#productionplanlistcreateitem_0) | **POST** /api/v1/productionplanlist/ | Create Item |
| [**productionPlanListDeleteItem**](ProductionPlanListApi.md#productionplanlistdeleteitem) | **DELETE** /api/v1/productionplanlist/{item_id} | Delete Item |
| [**productionPlanListDeleteItem_0**](ProductionPlanListApi.md#productionplanlistdeleteitem_0) | **DELETE** /api/v1/productionplanlist/{item_id} | Delete Item |
| [**productionPlanListGetSchema**](ProductionPlanListApi.md#productionplanlistgetschema) | **GET** /api/v1/productionplanlist/schema | Get Schema |
| [**productionPlanListGetSchema_0**](ProductionPlanListApi.md#productionplanlistgetschema_0) | **GET** /api/v1/productionplanlist/schema | Get Schema |
| [**productionPlanListReadItem**](ProductionPlanListApi.md#productionplanlistreaditem) | **GET** /api/v1/productionplanlist/{item_id} | Read Item |
| [**productionPlanListReadItem_0**](ProductionPlanListApi.md#productionplanlistreaditem_0) | **GET** /api/v1/productionplanlist/{item_id} | Read Item |
| [**productionPlanListReadItems**](ProductionPlanListApi.md#productionplanlistreaditems) | **GET** /api/v1/productionplanlist/ | Read Items |
| [**productionPlanListReadItems_0**](ProductionPlanListApi.md#productionplanlistreaditems_0) | **GET** /api/v1/productionplanlist/ | Read Items |
| [**productionPlanListUpdateItem**](ProductionPlanListApi.md#productionplanlistupdateitem) | **PATCH** /api/v1/productionplanlist/{item_id} | Update Item |
| [**productionPlanListUpdateItem_0**](ProductionPlanListApi.md#productionplanlistupdateitem_0) | **PATCH** /api/v1/productionplanlist/{item_id} | Update Item |



## productionPlanListCreateItem

> ProductionPlanListOutput productionPlanListCreateItem(productionPlanListInput)

Create Item

### Example

```ts
import {
  Configuration,
  ProductionPlanListApi,
} from '';
import type { ProductionPlanListCreateItemRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure OAuth2 access token for authorization: OAuth2PasswordBearer password
    accessToken: "YOUR ACCESS TOKEN",
  });
  const api = new ProductionPlanListApi(config);

  const body = {
    // ProductionPlanListInput
    productionPlanListInput: ...,
  } satisfies ProductionPlanListCreateItemRequest;

  try {
    const data = await api.productionPlanListCreateItem(body);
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
| **productionPlanListInput** | [ProductionPlanListInput](ProductionPlanListInput.md) |  | |

### Return type

[**ProductionPlanListOutput**](ProductionPlanListOutput.md)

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


## productionPlanListCreateItem_0

> ProductionPlanListOutput productionPlanListCreateItem_0(productionPlanListInput)

Create Item

### Example

```ts
import {
  Configuration,
  ProductionPlanListApi,
} from '';
import type { ProductionPlanListCreateItem0Request } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure OAuth2 access token for authorization: OAuth2PasswordBearer password
    accessToken: "YOUR ACCESS TOKEN",
  });
  const api = new ProductionPlanListApi(config);

  const body = {
    // ProductionPlanListInput
    productionPlanListInput: ...,
  } satisfies ProductionPlanListCreateItem0Request;

  try {
    const data = await api.productionPlanListCreateItem_0(body);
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
| **productionPlanListInput** | [ProductionPlanListInput](ProductionPlanListInput.md) |  | |

### Return type

[**ProductionPlanListOutput**](ProductionPlanListOutput.md)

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


## productionPlanListDeleteItem

> any productionPlanListDeleteItem(itemId)

Delete Item

### Example

```ts
import {
  Configuration,
  ProductionPlanListApi,
} from '';
import type { ProductionPlanListDeleteItemRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure OAuth2 access token for authorization: OAuth2PasswordBearer password
    accessToken: "YOUR ACCESS TOKEN",
  });
  const api = new ProductionPlanListApi(config);

  const body = {
    // ItemId
    itemId: ...,
  } satisfies ProductionPlanListDeleteItemRequest;

  try {
    const data = await api.productionPlanListDeleteItem(body);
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


## productionPlanListDeleteItem_0

> any productionPlanListDeleteItem_0(itemId)

Delete Item

### Example

```ts
import {
  Configuration,
  ProductionPlanListApi,
} from '';
import type { ProductionPlanListDeleteItem0Request } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure OAuth2 access token for authorization: OAuth2PasswordBearer password
    accessToken: "YOUR ACCESS TOKEN",
  });
  const api = new ProductionPlanListApi(config);

  const body = {
    // ItemId
    itemId: ...,
  } satisfies ProductionPlanListDeleteItem0Request;

  try {
    const data = await api.productionPlanListDeleteItem_0(body);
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


## productionPlanListGetSchema

> any productionPlanListGetSchema()

Get Schema

### Example

```ts
import {
  Configuration,
  ProductionPlanListApi,
} from '';
import type { ProductionPlanListGetSchemaRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure OAuth2 access token for authorization: OAuth2PasswordBearer password
    accessToken: "YOUR ACCESS TOKEN",
  });
  const api = new ProductionPlanListApi(config);

  try {
    const data = await api.productionPlanListGetSchema();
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


## productionPlanListGetSchema_0

> any productionPlanListGetSchema_0()

Get Schema

### Example

```ts
import {
  Configuration,
  ProductionPlanListApi,
} from '';
import type { ProductionPlanListGetSchema0Request } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure OAuth2 access token for authorization: OAuth2PasswordBearer password
    accessToken: "YOUR ACCESS TOKEN",
  });
  const api = new ProductionPlanListApi(config);

  try {
    const data = await api.productionPlanListGetSchema_0();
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


## productionPlanListReadItem

> ProductionPlanListOutput productionPlanListReadItem(itemId)

Read Item

### Example

```ts
import {
  Configuration,
  ProductionPlanListApi,
} from '';
import type { ProductionPlanListReadItemRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure OAuth2 access token for authorization: OAuth2PasswordBearer password
    accessToken: "YOUR ACCESS TOKEN",
  });
  const api = new ProductionPlanListApi(config);

  const body = {
    // ItemId
    itemId: ...,
  } satisfies ProductionPlanListReadItemRequest;

  try {
    const data = await api.productionPlanListReadItem(body);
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

[**ProductionPlanListOutput**](ProductionPlanListOutput.md)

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


## productionPlanListReadItem_0

> ProductionPlanListOutput productionPlanListReadItem_0(itemId)

Read Item

### Example

```ts
import {
  Configuration,
  ProductionPlanListApi,
} from '';
import type { ProductionPlanListReadItem0Request } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure OAuth2 access token for authorization: OAuth2PasswordBearer password
    accessToken: "YOUR ACCESS TOKEN",
  });
  const api = new ProductionPlanListApi(config);

  const body = {
    // ItemId
    itemId: ...,
  } satisfies ProductionPlanListReadItem0Request;

  try {
    const data = await api.productionPlanListReadItem_0(body);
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

[**ProductionPlanListOutput**](ProductionPlanListOutput.md)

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


## productionPlanListReadItems

> PaginatedProductionPlanListResponse productionPlanListReadItems(page, size, search, sort)

Read Items

### Example

```ts
import {
  Configuration,
  ProductionPlanListApi,
} from '';
import type { ProductionPlanListReadItemsRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure OAuth2 access token for authorization: OAuth2PasswordBearer password
    accessToken: "YOUR ACCESS TOKEN",
  });
  const api = new ProductionPlanListApi(config);

  const body = {
    // number | Page number (optional)
    page: 56,
    // number | Items per page (optional)
    size: 56,
    // string | Global search term (optional)
    search: search_example,
    // string | Comma-separated sort fields (e.g. name,-age) (optional)
    sort: sort_example,
  } satisfies ProductionPlanListReadItemsRequest;

  try {
    const data = await api.productionPlanListReadItems(body);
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

[**PaginatedProductionPlanListResponse**](PaginatedProductionPlanListResponse.md)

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


## productionPlanListReadItems_0

> PaginatedProductionPlanListResponse productionPlanListReadItems_0(page, size, search, sort)

Read Items

### Example

```ts
import {
  Configuration,
  ProductionPlanListApi,
} from '';
import type { ProductionPlanListReadItems0Request } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure OAuth2 access token for authorization: OAuth2PasswordBearer password
    accessToken: "YOUR ACCESS TOKEN",
  });
  const api = new ProductionPlanListApi(config);

  const body = {
    // number | Page number (optional)
    page: 56,
    // number | Items per page (optional)
    size: 56,
    // string | Global search term (optional)
    search: search_example,
    // string | Comma-separated sort fields (e.g. name,-age) (optional)
    sort: sort_example,
  } satisfies ProductionPlanListReadItems0Request;

  try {
    const data = await api.productionPlanListReadItems_0(body);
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

[**PaginatedProductionPlanListResponse**](PaginatedProductionPlanListResponse.md)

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


## productionPlanListUpdateItem

> ProductionPlanListOutput productionPlanListUpdateItem(itemId, productionPlanListInput)

Update Item

### Example

```ts
import {
  Configuration,
  ProductionPlanListApi,
} from '';
import type { ProductionPlanListUpdateItemRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure OAuth2 access token for authorization: OAuth2PasswordBearer password
    accessToken: "YOUR ACCESS TOKEN",
  });
  const api = new ProductionPlanListApi(config);

  const body = {
    // ItemId
    itemId: ...,
    // ProductionPlanListInput
    productionPlanListInput: ...,
  } satisfies ProductionPlanListUpdateItemRequest;

  try {
    const data = await api.productionPlanListUpdateItem(body);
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
| **productionPlanListInput** | [ProductionPlanListInput](ProductionPlanListInput.md) |  | |

### Return type

[**ProductionPlanListOutput**](ProductionPlanListOutput.md)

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


## productionPlanListUpdateItem_0

> ProductionPlanListOutput productionPlanListUpdateItem_0(itemId, productionPlanListInput)

Update Item

### Example

```ts
import {
  Configuration,
  ProductionPlanListApi,
} from '';
import type { ProductionPlanListUpdateItem0Request } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure OAuth2 access token for authorization: OAuth2PasswordBearer password
    accessToken: "YOUR ACCESS TOKEN",
  });
  const api = new ProductionPlanListApi(config);

  const body = {
    // ItemId
    itemId: ...,
    // ProductionPlanListInput
    productionPlanListInput: ...,
  } satisfies ProductionPlanListUpdateItem0Request;

  try {
    const data = await api.productionPlanListUpdateItem_0(body);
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
| **productionPlanListInput** | [ProductionPlanListInput](ProductionPlanListInput.md) |  | |

### Return type

[**ProductionPlanListOutput**](ProductionPlanListOutput.md)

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

