# ProductionPlanApi

All URIs are relative to *http://localhost*

| Method | HTTP request | Description |
|------------- | ------------- | -------------|
| [**productionPlanCreateItem**](ProductionPlanApi.md#productionplancreateitem) | **POST** /api/v1/productionplan/ | Create Item |
| [**productionPlanCreateItem_0**](ProductionPlanApi.md#productionplancreateitem_0) | **POST** /api/v1/productionplan/ | Create Item |
| [**productionPlanDeleteItem**](ProductionPlanApi.md#productionplandeleteitem) | **DELETE** /api/v1/productionplan/{item_id} | Delete Item |
| [**productionPlanDeleteItem_0**](ProductionPlanApi.md#productionplandeleteitem_0) | **DELETE** /api/v1/productionplan/{item_id} | Delete Item |
| [**productionPlanGetSchema**](ProductionPlanApi.md#productionplangetschema) | **GET** /api/v1/productionplan/schema | Get Schema |
| [**productionPlanGetSchema_0**](ProductionPlanApi.md#productionplangetschema_0) | **GET** /api/v1/productionplan/schema | Get Schema |
| [**productionPlanReadItem**](ProductionPlanApi.md#productionplanreaditem) | **GET** /api/v1/productionplan/{item_id} | Read Item |
| [**productionPlanReadItem_0**](ProductionPlanApi.md#productionplanreaditem_0) | **GET** /api/v1/productionplan/{item_id} | Read Item |
| [**productionPlanReadItems**](ProductionPlanApi.md#productionplanreaditems) | **GET** /api/v1/productionplan/ | Read Items |
| [**productionPlanReadItems_0**](ProductionPlanApi.md#productionplanreaditems_0) | **GET** /api/v1/productionplan/ | Read Items |
| [**productionPlanUpdateItem**](ProductionPlanApi.md#productionplanupdateitem) | **PATCH** /api/v1/productionplan/{item_id} | Update Item |
| [**productionPlanUpdateItem_0**](ProductionPlanApi.md#productionplanupdateitem_0) | **PATCH** /api/v1/productionplan/{item_id} | Update Item |



## productionPlanCreateItem

> ProductionPlanResponse productionPlanCreateItem(productionPlan)

Create Item

### Example

```ts
import {
  Configuration,
  ProductionPlanApi,
} from '';
import type { ProductionPlanCreateItemRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure OAuth2 access token for authorization: OAuth2PasswordBearer password
    accessToken: "YOUR ACCESS TOKEN",
  });
  const api = new ProductionPlanApi(config);

  const body = {
    // ProductionPlan
    productionPlan: ...,
  } satisfies ProductionPlanCreateItemRequest;

  try {
    const data = await api.productionPlanCreateItem(body);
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
| **productionPlan** | [ProductionPlan](ProductionPlan.md) |  | |

### Return type

[**ProductionPlanResponse**](ProductionPlanResponse.md)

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


## productionPlanCreateItem_0

> ProductionPlanResponse productionPlanCreateItem_0(productionPlan)

Create Item

### Example

```ts
import {
  Configuration,
  ProductionPlanApi,
} from '';
import type { ProductionPlanCreateItem0Request } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure OAuth2 access token for authorization: OAuth2PasswordBearer password
    accessToken: "YOUR ACCESS TOKEN",
  });
  const api = new ProductionPlanApi(config);

  const body = {
    // ProductionPlan
    productionPlan: ...,
  } satisfies ProductionPlanCreateItem0Request;

  try {
    const data = await api.productionPlanCreateItem_0(body);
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
| **productionPlan** | [ProductionPlan](ProductionPlan.md) |  | |

### Return type

[**ProductionPlanResponse**](ProductionPlanResponse.md)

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


## productionPlanDeleteItem

> any productionPlanDeleteItem(itemId)

Delete Item

### Example

```ts
import {
  Configuration,
  ProductionPlanApi,
} from '';
import type { ProductionPlanDeleteItemRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure OAuth2 access token for authorization: OAuth2PasswordBearer password
    accessToken: "YOUR ACCESS TOKEN",
  });
  const api = new ProductionPlanApi(config);

  const body = {
    // ItemId
    itemId: ...,
  } satisfies ProductionPlanDeleteItemRequest;

  try {
    const data = await api.productionPlanDeleteItem(body);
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


## productionPlanDeleteItem_0

> any productionPlanDeleteItem_0(itemId)

Delete Item

### Example

```ts
import {
  Configuration,
  ProductionPlanApi,
} from '';
import type { ProductionPlanDeleteItem0Request } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure OAuth2 access token for authorization: OAuth2PasswordBearer password
    accessToken: "YOUR ACCESS TOKEN",
  });
  const api = new ProductionPlanApi(config);

  const body = {
    // ItemId
    itemId: ...,
  } satisfies ProductionPlanDeleteItem0Request;

  try {
    const data = await api.productionPlanDeleteItem_0(body);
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


## productionPlanGetSchema

> any productionPlanGetSchema()

Get Schema

### Example

```ts
import {
  Configuration,
  ProductionPlanApi,
} from '';
import type { ProductionPlanGetSchemaRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure OAuth2 access token for authorization: OAuth2PasswordBearer password
    accessToken: "YOUR ACCESS TOKEN",
  });
  const api = new ProductionPlanApi(config);

  try {
    const data = await api.productionPlanGetSchema();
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


## productionPlanGetSchema_0

> any productionPlanGetSchema_0()

Get Schema

### Example

```ts
import {
  Configuration,
  ProductionPlanApi,
} from '';
import type { ProductionPlanGetSchema0Request } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure OAuth2 access token for authorization: OAuth2PasswordBearer password
    accessToken: "YOUR ACCESS TOKEN",
  });
  const api = new ProductionPlanApi(config);

  try {
    const data = await api.productionPlanGetSchema_0();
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


## productionPlanReadItem

> ProductionPlanResponse productionPlanReadItem(itemId)

Read Item

### Example

```ts
import {
  Configuration,
  ProductionPlanApi,
} from '';
import type { ProductionPlanReadItemRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure OAuth2 access token for authorization: OAuth2PasswordBearer password
    accessToken: "YOUR ACCESS TOKEN",
  });
  const api = new ProductionPlanApi(config);

  const body = {
    // ItemId
    itemId: ...,
  } satisfies ProductionPlanReadItemRequest;

  try {
    const data = await api.productionPlanReadItem(body);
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

[**ProductionPlanResponse**](ProductionPlanResponse.md)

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


## productionPlanReadItem_0

> ProductionPlanResponse productionPlanReadItem_0(itemId)

Read Item

### Example

```ts
import {
  Configuration,
  ProductionPlanApi,
} from '';
import type { ProductionPlanReadItem0Request } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure OAuth2 access token for authorization: OAuth2PasswordBearer password
    accessToken: "YOUR ACCESS TOKEN",
  });
  const api = new ProductionPlanApi(config);

  const body = {
    // ItemId
    itemId: ...,
  } satisfies ProductionPlanReadItem0Request;

  try {
    const data = await api.productionPlanReadItem_0(body);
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

[**ProductionPlanResponse**](ProductionPlanResponse.md)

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


## productionPlanReadItems

> PaginatedProductionPlanResponse productionPlanReadItems(page, size, search, sort)

Read Items

### Example

```ts
import {
  Configuration,
  ProductionPlanApi,
} from '';
import type { ProductionPlanReadItemsRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure OAuth2 access token for authorization: OAuth2PasswordBearer password
    accessToken: "YOUR ACCESS TOKEN",
  });
  const api = new ProductionPlanApi(config);

  const body = {
    // number | Page number (optional)
    page: 56,
    // number | Items per page (optional)
    size: 56,
    // string | Global search term (optional)
    search: search_example,
    // string | Comma-separated sort fields (e.g. name,-age) (optional)
    sort: sort_example,
  } satisfies ProductionPlanReadItemsRequest;

  try {
    const data = await api.productionPlanReadItems(body);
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

[**PaginatedProductionPlanResponse**](PaginatedProductionPlanResponse.md)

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


## productionPlanReadItems_0

> PaginatedProductionPlanResponse productionPlanReadItems_0(page, size, search, sort)

Read Items

### Example

```ts
import {
  Configuration,
  ProductionPlanApi,
} from '';
import type { ProductionPlanReadItems0Request } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure OAuth2 access token for authorization: OAuth2PasswordBearer password
    accessToken: "YOUR ACCESS TOKEN",
  });
  const api = new ProductionPlanApi(config);

  const body = {
    // number | Page number (optional)
    page: 56,
    // number | Items per page (optional)
    size: 56,
    // string | Global search term (optional)
    search: search_example,
    // string | Comma-separated sort fields (e.g. name,-age) (optional)
    sort: sort_example,
  } satisfies ProductionPlanReadItems0Request;

  try {
    const data = await api.productionPlanReadItems_0(body);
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

[**PaginatedProductionPlanResponse**](PaginatedProductionPlanResponse.md)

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


## productionPlanUpdateItem

> ProductionPlanResponse productionPlanUpdateItem(itemId, productionPlan)

Update Item

### Example

```ts
import {
  Configuration,
  ProductionPlanApi,
} from '';
import type { ProductionPlanUpdateItemRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure OAuth2 access token for authorization: OAuth2PasswordBearer password
    accessToken: "YOUR ACCESS TOKEN",
  });
  const api = new ProductionPlanApi(config);

  const body = {
    // ItemId
    itemId: ...,
    // ProductionPlan
    productionPlan: ...,
  } satisfies ProductionPlanUpdateItemRequest;

  try {
    const data = await api.productionPlanUpdateItem(body);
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
| **productionPlan** | [ProductionPlan](ProductionPlan.md) |  | |

### Return type

[**ProductionPlanResponse**](ProductionPlanResponse.md)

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


## productionPlanUpdateItem_0

> ProductionPlanResponse productionPlanUpdateItem_0(itemId, productionPlan)

Update Item

### Example

```ts
import {
  Configuration,
  ProductionPlanApi,
} from '';
import type { ProductionPlanUpdateItem0Request } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure OAuth2 access token for authorization: OAuth2PasswordBearer password
    accessToken: "YOUR ACCESS TOKEN",
  });
  const api = new ProductionPlanApi(config);

  const body = {
    // ItemId
    itemId: ...,
    // ProductionPlan
    productionPlan: ...,
  } satisfies ProductionPlanUpdateItem0Request;

  try {
    const data = await api.productionPlanUpdateItem_0(body);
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
| **productionPlan** | [ProductionPlan](ProductionPlan.md) |  | |

### Return type

[**ProductionPlanResponse**](ProductionPlanResponse.md)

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

