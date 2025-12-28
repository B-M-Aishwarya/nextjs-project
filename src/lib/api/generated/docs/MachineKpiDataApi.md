# MachineKpiDataApi

All URIs are relative to *http://localhost*

| Method | HTTP request | Description |
|------------- | ------------- | -------------|
| [**machineKpiDataCreateItem**](MachineKpiDataApi.md#machinekpidatacreateitem) | **POST** /api/v1/machinekpidata/ | Create Item |
| [**machineKpiDataCreateItem_0**](MachineKpiDataApi.md#machinekpidatacreateitem_0) | **POST** /api/v1/machinekpidata/ | Create Item |
| [**machineKpiDataDeleteItem**](MachineKpiDataApi.md#machinekpidatadeleteitem) | **DELETE** /api/v1/machinekpidata/{item_id} | Delete Item |
| [**machineKpiDataDeleteItem_0**](MachineKpiDataApi.md#machinekpidatadeleteitem_0) | **DELETE** /api/v1/machinekpidata/{item_id} | Delete Item |
| [**machineKpiDataGetSchema**](MachineKpiDataApi.md#machinekpidatagetschema) | **GET** /api/v1/machinekpidata/schema | Get Schema |
| [**machineKpiDataGetSchema_0**](MachineKpiDataApi.md#machinekpidatagetschema_0) | **GET** /api/v1/machinekpidata/schema | Get Schema |
| [**machineKpiDataReadItem**](MachineKpiDataApi.md#machinekpidatareaditem) | **GET** /api/v1/machinekpidata/{item_id} | Read Item |
| [**machineKpiDataReadItem_0**](MachineKpiDataApi.md#machinekpidatareaditem_0) | **GET** /api/v1/machinekpidata/{item_id} | Read Item |
| [**machineKpiDataReadItems**](MachineKpiDataApi.md#machinekpidatareaditems) | **GET** /api/v1/machinekpidata/ | Read Items |
| [**machineKpiDataReadItems_0**](MachineKpiDataApi.md#machinekpidatareaditems_0) | **GET** /api/v1/machinekpidata/ | Read Items |
| [**machineKpiDataUpdateItem**](MachineKpiDataApi.md#machinekpidataupdateitem) | **PATCH** /api/v1/machinekpidata/{item_id} | Update Item |
| [**machineKpiDataUpdateItem_0**](MachineKpiDataApi.md#machinekpidataupdateitem_0) | **PATCH** /api/v1/machinekpidata/{item_id} | Update Item |



## machineKpiDataCreateItem

> MachineKpiData machineKpiDataCreateItem(machineKpiData)

Create Item

### Example

```ts
import {
  Configuration,
  MachineKpiDataApi,
} from '';
import type { MachineKpiDataCreateItemRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure OAuth2 access token for authorization: OAuth2PasswordBearer password
    accessToken: "YOUR ACCESS TOKEN",
  });
  const api = new MachineKpiDataApi(config);

  const body = {
    // MachineKpiData
    machineKpiData: ...,
  } satisfies MachineKpiDataCreateItemRequest;

  try {
    const data = await api.machineKpiDataCreateItem(body);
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
| **machineKpiData** | [MachineKpiData](MachineKpiData.md) |  | |

### Return type

[**MachineKpiData**](MachineKpiData.md)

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


## machineKpiDataCreateItem_0

> MachineKpiData machineKpiDataCreateItem_0(machineKpiData)

Create Item

### Example

```ts
import {
  Configuration,
  MachineKpiDataApi,
} from '';
import type { MachineKpiDataCreateItem0Request } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure OAuth2 access token for authorization: OAuth2PasswordBearer password
    accessToken: "YOUR ACCESS TOKEN",
  });
  const api = new MachineKpiDataApi(config);

  const body = {
    // MachineKpiData
    machineKpiData: ...,
  } satisfies MachineKpiDataCreateItem0Request;

  try {
    const data = await api.machineKpiDataCreateItem_0(body);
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
| **machineKpiData** | [MachineKpiData](MachineKpiData.md) |  | |

### Return type

[**MachineKpiData**](MachineKpiData.md)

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


## machineKpiDataDeleteItem

> any machineKpiDataDeleteItem(itemId)

Delete Item

### Example

```ts
import {
  Configuration,
  MachineKpiDataApi,
} from '';
import type { MachineKpiDataDeleteItemRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure OAuth2 access token for authorization: OAuth2PasswordBearer password
    accessToken: "YOUR ACCESS TOKEN",
  });
  const api = new MachineKpiDataApi(config);

  const body = {
    // ItemId
    itemId: ...,
  } satisfies MachineKpiDataDeleteItemRequest;

  try {
    const data = await api.machineKpiDataDeleteItem(body);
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


## machineKpiDataDeleteItem_0

> any machineKpiDataDeleteItem_0(itemId)

Delete Item

### Example

```ts
import {
  Configuration,
  MachineKpiDataApi,
} from '';
import type { MachineKpiDataDeleteItem0Request } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure OAuth2 access token for authorization: OAuth2PasswordBearer password
    accessToken: "YOUR ACCESS TOKEN",
  });
  const api = new MachineKpiDataApi(config);

  const body = {
    // ItemId
    itemId: ...,
  } satisfies MachineKpiDataDeleteItem0Request;

  try {
    const data = await api.machineKpiDataDeleteItem_0(body);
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


## machineKpiDataGetSchema

> any machineKpiDataGetSchema()

Get Schema

### Example

```ts
import {
  Configuration,
  MachineKpiDataApi,
} from '';
import type { MachineKpiDataGetSchemaRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure OAuth2 access token for authorization: OAuth2PasswordBearer password
    accessToken: "YOUR ACCESS TOKEN",
  });
  const api = new MachineKpiDataApi(config);

  try {
    const data = await api.machineKpiDataGetSchema();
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


## machineKpiDataGetSchema_0

> any machineKpiDataGetSchema_0()

Get Schema

### Example

```ts
import {
  Configuration,
  MachineKpiDataApi,
} from '';
import type { MachineKpiDataGetSchema0Request } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure OAuth2 access token for authorization: OAuth2PasswordBearer password
    accessToken: "YOUR ACCESS TOKEN",
  });
  const api = new MachineKpiDataApi(config);

  try {
    const data = await api.machineKpiDataGetSchema_0();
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


## machineKpiDataReadItem

> MachineKpiData machineKpiDataReadItem(itemId)

Read Item

### Example

```ts
import {
  Configuration,
  MachineKpiDataApi,
} from '';
import type { MachineKpiDataReadItemRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure OAuth2 access token for authorization: OAuth2PasswordBearer password
    accessToken: "YOUR ACCESS TOKEN",
  });
  const api = new MachineKpiDataApi(config);

  const body = {
    // ItemId
    itemId: ...,
  } satisfies MachineKpiDataReadItemRequest;

  try {
    const data = await api.machineKpiDataReadItem(body);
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

[**MachineKpiData**](MachineKpiData.md)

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


## machineKpiDataReadItem_0

> MachineKpiData machineKpiDataReadItem_0(itemId)

Read Item

### Example

```ts
import {
  Configuration,
  MachineKpiDataApi,
} from '';
import type { MachineKpiDataReadItem0Request } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure OAuth2 access token for authorization: OAuth2PasswordBearer password
    accessToken: "YOUR ACCESS TOKEN",
  });
  const api = new MachineKpiDataApi(config);

  const body = {
    // ItemId
    itemId: ...,
  } satisfies MachineKpiDataReadItem0Request;

  try {
    const data = await api.machineKpiDataReadItem_0(body);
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

[**MachineKpiData**](MachineKpiData.md)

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


## machineKpiDataReadItems

> PaginatedMachineKpiDataResponse machineKpiDataReadItems(page, size, search, sort)

Read Items

### Example

```ts
import {
  Configuration,
  MachineKpiDataApi,
} from '';
import type { MachineKpiDataReadItemsRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure OAuth2 access token for authorization: OAuth2PasswordBearer password
    accessToken: "YOUR ACCESS TOKEN",
  });
  const api = new MachineKpiDataApi(config);

  const body = {
    // number | Page number (optional)
    page: 56,
    // number | Items per page (optional)
    size: 56,
    // string | Global search term (optional)
    search: search_example,
    // string | Comma-separated sort fields (e.g. name,-age) (optional)
    sort: sort_example,
  } satisfies MachineKpiDataReadItemsRequest;

  try {
    const data = await api.machineKpiDataReadItems(body);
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

[**PaginatedMachineKpiDataResponse**](PaginatedMachineKpiDataResponse.md)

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


## machineKpiDataReadItems_0

> PaginatedMachineKpiDataResponse machineKpiDataReadItems_0(page, size, search, sort)

Read Items

### Example

```ts
import {
  Configuration,
  MachineKpiDataApi,
} from '';
import type { MachineKpiDataReadItems0Request } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure OAuth2 access token for authorization: OAuth2PasswordBearer password
    accessToken: "YOUR ACCESS TOKEN",
  });
  const api = new MachineKpiDataApi(config);

  const body = {
    // number | Page number (optional)
    page: 56,
    // number | Items per page (optional)
    size: 56,
    // string | Global search term (optional)
    search: search_example,
    // string | Comma-separated sort fields (e.g. name,-age) (optional)
    sort: sort_example,
  } satisfies MachineKpiDataReadItems0Request;

  try {
    const data = await api.machineKpiDataReadItems_0(body);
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

[**PaginatedMachineKpiDataResponse**](PaginatedMachineKpiDataResponse.md)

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


## machineKpiDataUpdateItem

> MachineKpiData machineKpiDataUpdateItem(itemId, machineKpiData)

Update Item

### Example

```ts
import {
  Configuration,
  MachineKpiDataApi,
} from '';
import type { MachineKpiDataUpdateItemRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure OAuth2 access token for authorization: OAuth2PasswordBearer password
    accessToken: "YOUR ACCESS TOKEN",
  });
  const api = new MachineKpiDataApi(config);

  const body = {
    // ItemId
    itemId: ...,
    // MachineKpiData
    machineKpiData: ...,
  } satisfies MachineKpiDataUpdateItemRequest;

  try {
    const data = await api.machineKpiDataUpdateItem(body);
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
| **machineKpiData** | [MachineKpiData](MachineKpiData.md) |  | |

### Return type

[**MachineKpiData**](MachineKpiData.md)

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


## machineKpiDataUpdateItem_0

> MachineKpiData machineKpiDataUpdateItem_0(itemId, machineKpiData)

Update Item

### Example

```ts
import {
  Configuration,
  MachineKpiDataApi,
} from '';
import type { MachineKpiDataUpdateItem0Request } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure OAuth2 access token for authorization: OAuth2PasswordBearer password
    accessToken: "YOUR ACCESS TOKEN",
  });
  const api = new MachineKpiDataApi(config);

  const body = {
    // ItemId
    itemId: ...,
    // MachineKpiData
    machineKpiData: ...,
  } satisfies MachineKpiDataUpdateItem0Request;

  try {
    const data = await api.machineKpiDataUpdateItem_0(body);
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
| **machineKpiData** | [MachineKpiData](MachineKpiData.md) |  | |

### Return type

[**MachineKpiData**](MachineKpiData.md)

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

