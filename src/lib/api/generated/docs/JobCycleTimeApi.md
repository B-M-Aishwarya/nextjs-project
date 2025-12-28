# JobCycleTimeApi

All URIs are relative to *http://localhost*

| Method | HTTP request | Description |
|------------- | ------------- | -------------|
| [**jobCycleTimeCreateItem**](JobCycleTimeApi.md#jobcycletimecreateitem) | **POST** /api/v1/jobcycletime/ | Create Item |
| [**jobCycleTimeCreateItem_0**](JobCycleTimeApi.md#jobcycletimecreateitem_0) | **POST** /api/v1/jobcycletime/ | Create Item |
| [**jobCycleTimeDeleteItem**](JobCycleTimeApi.md#jobcycletimedeleteitem) | **DELETE** /api/v1/jobcycletime/{item_id} | Delete Item |
| [**jobCycleTimeDeleteItem_0**](JobCycleTimeApi.md#jobcycletimedeleteitem_0) | **DELETE** /api/v1/jobcycletime/{item_id} | Delete Item |
| [**jobCycleTimeGetSchema**](JobCycleTimeApi.md#jobcycletimegetschema) | **GET** /api/v1/jobcycletime/schema | Get Schema |
| [**jobCycleTimeGetSchema_0**](JobCycleTimeApi.md#jobcycletimegetschema_0) | **GET** /api/v1/jobcycletime/schema | Get Schema |
| [**jobCycleTimeReadItem**](JobCycleTimeApi.md#jobcycletimereaditem) | **GET** /api/v1/jobcycletime/{item_id} | Read Item |
| [**jobCycleTimeReadItem_0**](JobCycleTimeApi.md#jobcycletimereaditem_0) | **GET** /api/v1/jobcycletime/{item_id} | Read Item |
| [**jobCycleTimeReadItems**](JobCycleTimeApi.md#jobcycletimereaditems) | **GET** /api/v1/jobcycletime/ | Read Items |
| [**jobCycleTimeReadItems_0**](JobCycleTimeApi.md#jobcycletimereaditems_0) | **GET** /api/v1/jobcycletime/ | Read Items |
| [**jobCycleTimeUpdateItem**](JobCycleTimeApi.md#jobcycletimeupdateitem) | **PATCH** /api/v1/jobcycletime/{item_id} | Update Item |
| [**jobCycleTimeUpdateItem_0**](JobCycleTimeApi.md#jobcycletimeupdateitem_0) | **PATCH** /api/v1/jobcycletime/{item_id} | Update Item |



## jobCycleTimeCreateItem

> JobCycleTime jobCycleTimeCreateItem(jobCycleTime)

Create Item

### Example

```ts
import {
  Configuration,
  JobCycleTimeApi,
} from '';
import type { JobCycleTimeCreateItemRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure OAuth2 access token for authorization: OAuth2PasswordBearer password
    accessToken: "YOUR ACCESS TOKEN",
  });
  const api = new JobCycleTimeApi(config);

  const body = {
    // JobCycleTime
    jobCycleTime: ...,
  } satisfies JobCycleTimeCreateItemRequest;

  try {
    const data = await api.jobCycleTimeCreateItem(body);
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
| **jobCycleTime** | [JobCycleTime](JobCycleTime.md) |  | |

### Return type

[**JobCycleTime**](JobCycleTime.md)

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


## jobCycleTimeCreateItem_0

> JobCycleTime jobCycleTimeCreateItem_0(jobCycleTime)

Create Item

### Example

```ts
import {
  Configuration,
  JobCycleTimeApi,
} from '';
import type { JobCycleTimeCreateItem0Request } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure OAuth2 access token for authorization: OAuth2PasswordBearer password
    accessToken: "YOUR ACCESS TOKEN",
  });
  const api = new JobCycleTimeApi(config);

  const body = {
    // JobCycleTime
    jobCycleTime: ...,
  } satisfies JobCycleTimeCreateItem0Request;

  try {
    const data = await api.jobCycleTimeCreateItem_0(body);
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
| **jobCycleTime** | [JobCycleTime](JobCycleTime.md) |  | |

### Return type

[**JobCycleTime**](JobCycleTime.md)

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


## jobCycleTimeDeleteItem

> any jobCycleTimeDeleteItem(itemId)

Delete Item

### Example

```ts
import {
  Configuration,
  JobCycleTimeApi,
} from '';
import type { JobCycleTimeDeleteItemRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure OAuth2 access token for authorization: OAuth2PasswordBearer password
    accessToken: "YOUR ACCESS TOKEN",
  });
  const api = new JobCycleTimeApi(config);

  const body = {
    // ItemId
    itemId: ...,
  } satisfies JobCycleTimeDeleteItemRequest;

  try {
    const data = await api.jobCycleTimeDeleteItem(body);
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


## jobCycleTimeDeleteItem_0

> any jobCycleTimeDeleteItem_0(itemId)

Delete Item

### Example

```ts
import {
  Configuration,
  JobCycleTimeApi,
} from '';
import type { JobCycleTimeDeleteItem0Request } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure OAuth2 access token for authorization: OAuth2PasswordBearer password
    accessToken: "YOUR ACCESS TOKEN",
  });
  const api = new JobCycleTimeApi(config);

  const body = {
    // ItemId
    itemId: ...,
  } satisfies JobCycleTimeDeleteItem0Request;

  try {
    const data = await api.jobCycleTimeDeleteItem_0(body);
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


## jobCycleTimeGetSchema

> any jobCycleTimeGetSchema()

Get Schema

### Example

```ts
import {
  Configuration,
  JobCycleTimeApi,
} from '';
import type { JobCycleTimeGetSchemaRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure OAuth2 access token for authorization: OAuth2PasswordBearer password
    accessToken: "YOUR ACCESS TOKEN",
  });
  const api = new JobCycleTimeApi(config);

  try {
    const data = await api.jobCycleTimeGetSchema();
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


## jobCycleTimeGetSchema_0

> any jobCycleTimeGetSchema_0()

Get Schema

### Example

```ts
import {
  Configuration,
  JobCycleTimeApi,
} from '';
import type { JobCycleTimeGetSchema0Request } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure OAuth2 access token for authorization: OAuth2PasswordBearer password
    accessToken: "YOUR ACCESS TOKEN",
  });
  const api = new JobCycleTimeApi(config);

  try {
    const data = await api.jobCycleTimeGetSchema_0();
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


## jobCycleTimeReadItem

> JobCycleTime jobCycleTimeReadItem(itemId)

Read Item

### Example

```ts
import {
  Configuration,
  JobCycleTimeApi,
} from '';
import type { JobCycleTimeReadItemRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure OAuth2 access token for authorization: OAuth2PasswordBearer password
    accessToken: "YOUR ACCESS TOKEN",
  });
  const api = new JobCycleTimeApi(config);

  const body = {
    // ItemId
    itemId: ...,
  } satisfies JobCycleTimeReadItemRequest;

  try {
    const data = await api.jobCycleTimeReadItem(body);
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

[**JobCycleTime**](JobCycleTime.md)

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


## jobCycleTimeReadItem_0

> JobCycleTime jobCycleTimeReadItem_0(itemId)

Read Item

### Example

```ts
import {
  Configuration,
  JobCycleTimeApi,
} from '';
import type { JobCycleTimeReadItem0Request } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure OAuth2 access token for authorization: OAuth2PasswordBearer password
    accessToken: "YOUR ACCESS TOKEN",
  });
  const api = new JobCycleTimeApi(config);

  const body = {
    // ItemId
    itemId: ...,
  } satisfies JobCycleTimeReadItem0Request;

  try {
    const data = await api.jobCycleTimeReadItem_0(body);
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

[**JobCycleTime**](JobCycleTime.md)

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


## jobCycleTimeReadItems

> PaginatedJobCycleTimeResponse jobCycleTimeReadItems(page, size, search, sort)

Read Items

### Example

```ts
import {
  Configuration,
  JobCycleTimeApi,
} from '';
import type { JobCycleTimeReadItemsRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure OAuth2 access token for authorization: OAuth2PasswordBearer password
    accessToken: "YOUR ACCESS TOKEN",
  });
  const api = new JobCycleTimeApi(config);

  const body = {
    // number | Page number (optional)
    page: 56,
    // number | Items per page (optional)
    size: 56,
    // string | Global search term (optional)
    search: search_example,
    // string | Comma-separated sort fields (e.g. name,-age) (optional)
    sort: sort_example,
  } satisfies JobCycleTimeReadItemsRequest;

  try {
    const data = await api.jobCycleTimeReadItems(body);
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

[**PaginatedJobCycleTimeResponse**](PaginatedJobCycleTimeResponse.md)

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


## jobCycleTimeReadItems_0

> PaginatedJobCycleTimeResponse jobCycleTimeReadItems_0(page, size, search, sort)

Read Items

### Example

```ts
import {
  Configuration,
  JobCycleTimeApi,
} from '';
import type { JobCycleTimeReadItems0Request } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure OAuth2 access token for authorization: OAuth2PasswordBearer password
    accessToken: "YOUR ACCESS TOKEN",
  });
  const api = new JobCycleTimeApi(config);

  const body = {
    // number | Page number (optional)
    page: 56,
    // number | Items per page (optional)
    size: 56,
    // string | Global search term (optional)
    search: search_example,
    // string | Comma-separated sort fields (e.g. name,-age) (optional)
    sort: sort_example,
  } satisfies JobCycleTimeReadItems0Request;

  try {
    const data = await api.jobCycleTimeReadItems_0(body);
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

[**PaginatedJobCycleTimeResponse**](PaginatedJobCycleTimeResponse.md)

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


## jobCycleTimeUpdateItem

> JobCycleTime jobCycleTimeUpdateItem(itemId, jobCycleTime)

Update Item

### Example

```ts
import {
  Configuration,
  JobCycleTimeApi,
} from '';
import type { JobCycleTimeUpdateItemRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure OAuth2 access token for authorization: OAuth2PasswordBearer password
    accessToken: "YOUR ACCESS TOKEN",
  });
  const api = new JobCycleTimeApi(config);

  const body = {
    // ItemId
    itemId: ...,
    // JobCycleTime
    jobCycleTime: ...,
  } satisfies JobCycleTimeUpdateItemRequest;

  try {
    const data = await api.jobCycleTimeUpdateItem(body);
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
| **jobCycleTime** | [JobCycleTime](JobCycleTime.md) |  | |

### Return type

[**JobCycleTime**](JobCycleTime.md)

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


## jobCycleTimeUpdateItem_0

> JobCycleTime jobCycleTimeUpdateItem_0(itemId, jobCycleTime)

Update Item

### Example

```ts
import {
  Configuration,
  JobCycleTimeApi,
} from '';
import type { JobCycleTimeUpdateItem0Request } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure OAuth2 access token for authorization: OAuth2PasswordBearer password
    accessToken: "YOUR ACCESS TOKEN",
  });
  const api = new JobCycleTimeApi(config);

  const body = {
    // ItemId
    itemId: ...,
    // JobCycleTime
    jobCycleTime: ...,
  } satisfies JobCycleTimeUpdateItem0Request;

  try {
    const data = await api.jobCycleTimeUpdateItem_0(body);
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
| **jobCycleTime** | [JobCycleTime](JobCycleTime.md) |  | |

### Return type

[**JobCycleTime**](JobCycleTime.md)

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

