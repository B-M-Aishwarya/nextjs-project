# SemanticApi

All URIs are relative to *http://localhost*

| Method | HTTP request | Description |
|------------- | ------------- | -------------|
| [**semanticAddField**](SemanticApi.md#semanticaddfield) | **POST** /api/v1/semantic/entities/{entity_id}/fields | Add Field |
| [**semanticCreateEntity**](SemanticApi.md#semanticcreateentity) | **POST** /api/v1/semantic/entities | Create Entity |
| [**semanticCreateRecord**](SemanticApi.md#semanticcreaterecord) | **POST** /api/v1/semantic/data/{entity_name} | Create Record |
| [**semanticDeleteEntity**](SemanticApi.md#semanticdeleteentity) | **DELETE** /api/v1/semantic/entities/{entity_id} | Delete Entity |
| [**semanticDeleteRecord**](SemanticApi.md#semanticdeleterecord) | **DELETE** /api/v1/semantic/data/{entity_name}/{record_id} | Delete Record |
| [**semanticGetEntity**](SemanticApi.md#semanticgetentity) | **GET** /api/v1/semantic/entities/{name} | Get Entity |
| [**semanticListData**](SemanticApi.md#semanticlistdata) | **GET** /api/v1/semantic/data/{entity_name} | List Data |
| [**semanticListEntities**](SemanticApi.md#semanticlistentities) | **GET** /api/v1/semantic/entities | List Entities |
| [**semanticUpdateEntity**](SemanticApi.md#semanticupdateentity) | **PATCH** /api/v1/semantic/entities/{entity_id} | Update Entity |
| [**semanticUpdateField**](SemanticApi.md#semanticupdatefield) | **PATCH** /api/v1/semantic/entities/{entity_id}/fields/{field_id} | Update Field |
| [**semanticUpdateRecord**](SemanticApi.md#semanticupdaterecord) | **PATCH** /api/v1/semantic/data/{entity_name}/{record_id} | Update Record |



## semanticAddField

> FieldDefinitionRead semanticAddField(entityId, fieldCreate)

Add Field

### Example

```ts
import {
  Configuration,
  SemanticApi,
} from '';
import type { SemanticAddFieldRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure OAuth2 access token for authorization: OAuth2PasswordBearer password
    accessToken: "YOUR ACCESS TOKEN",
  });
  const api = new SemanticApi(config);

  const body = {
    // string
    entityId: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
    // FieldCreate
    fieldCreate: ...,
  } satisfies SemanticAddFieldRequest;

  try {
    const data = await api.semanticAddField(body);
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
| **entityId** | `string` |  | [Defaults to `undefined`] |
| **fieldCreate** | [FieldCreate](FieldCreate.md) |  | |

### Return type

[**FieldDefinitionRead**](FieldDefinitionRead.md)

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


## semanticCreateEntity

> EntityDefinition semanticCreateEntity(name, description)

Create Entity

### Example

```ts
import {
  Configuration,
  SemanticApi,
} from '';
import type { SemanticCreateEntityRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure OAuth2 access token for authorization: OAuth2PasswordBearer password
    accessToken: "YOUR ACCESS TOKEN",
  });
  const api = new SemanticApi(config);

  const body = {
    // string
    name: name_example,
    // string (optional)
    description: description_example,
  } satisfies SemanticCreateEntityRequest;

  try {
    const data = await api.semanticCreateEntity(body);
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
| **name** | `string` |  | [Defaults to `undefined`] |
| **description** | `string` |  | [Optional] [Defaults to `undefined`] |

### Return type

[**EntityDefinition**](EntityDefinition.md)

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


## semanticCreateRecord

> DynamicRecord semanticCreateRecord(entityName, requestBody)

Create Record

Create a record for a dynamic entity. The payload is validated against the entity\&#39;s defined fields.

### Example

```ts
import {
  Configuration,
  SemanticApi,
} from '';
import type { SemanticCreateRecordRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure OAuth2 access token for authorization: OAuth2PasswordBearer password
    accessToken: "YOUR ACCESS TOKEN",
  });
  const api = new SemanticApi(config);

  const body = {
    // string
    entityName: entityName_example,
    // { [key: string]: any; }
    requestBody: Object,
  } satisfies SemanticCreateRecordRequest;

  try {
    const data = await api.semanticCreateRecord(body);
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
| **entityName** | `string` |  | [Defaults to `undefined`] |
| **requestBody** | `{ [key: string]: any; }` |  | |

### Return type

[**DynamicRecord**](DynamicRecord.md)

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


## semanticDeleteEntity

> semanticDeleteEntity(entityId)

Delete Entity

### Example

```ts
import {
  Configuration,
  SemanticApi,
} from '';
import type { SemanticDeleteEntityRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure OAuth2 access token for authorization: OAuth2PasswordBearer password
    accessToken: "YOUR ACCESS TOKEN",
  });
  const api = new SemanticApi(config);

  const body = {
    // string
    entityId: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
  } satisfies SemanticDeleteEntityRequest;

  try {
    const data = await api.semanticDeleteEntity(body);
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
| **entityId** | `string` |  | [Defaults to `undefined`] |

### Return type

`void` (Empty response body)

### Authorization

[OAuth2PasswordBearer password](../README.md#OAuth2PasswordBearer-password)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **204** | Successful Response |  -  |
| **422** | Validation Error |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## semanticDeleteRecord

> any semanticDeleteRecord(entityName, recordId)

Delete Record

### Example

```ts
import {
  Configuration,
  SemanticApi,
} from '';
import type { SemanticDeleteRecordRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure OAuth2 access token for authorization: OAuth2PasswordBearer password
    accessToken: "YOUR ACCESS TOKEN",
  });
  const api = new SemanticApi(config);

  const body = {
    // string
    entityName: entityName_example,
    // string
    recordId: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
  } satisfies SemanticDeleteRecordRequest;

  try {
    const data = await api.semanticDeleteRecord(body);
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
| **entityName** | `string` |  | [Defaults to `undefined`] |
| **recordId** | `string` |  | [Defaults to `undefined`] |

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


## semanticGetEntity

> EntityDefinitionRead semanticGetEntity(name)

Get Entity

### Example

```ts
import {
  Configuration,
  SemanticApi,
} from '';
import type { SemanticGetEntityRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure OAuth2 access token for authorization: OAuth2PasswordBearer password
    accessToken: "YOUR ACCESS TOKEN",
  });
  const api = new SemanticApi(config);

  const body = {
    // string
    name: name_example,
  } satisfies SemanticGetEntityRequest;

  try {
    const data = await api.semanticGetEntity(body);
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
| **name** | `string` |  | [Defaults to `undefined`] |

### Return type

[**EntityDefinitionRead**](EntityDefinitionRead.md)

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


## semanticListData

> Array&lt;DynamicRecord&gt; semanticListData(entityName)

List Data

### Example

```ts
import {
  Configuration,
  SemanticApi,
} from '';
import type { SemanticListDataRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure OAuth2 access token for authorization: OAuth2PasswordBearer password
    accessToken: "YOUR ACCESS TOKEN",
  });
  const api = new SemanticApi(config);

  const body = {
    // string
    entityName: entityName_example,
  } satisfies SemanticListDataRequest;

  try {
    const data = await api.semanticListData(body);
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
| **entityName** | `string` |  | [Defaults to `undefined`] |

### Return type

[**Array&lt;DynamicRecord&gt;**](DynamicRecord.md)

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


## semanticListEntities

> Array&lt;EntityDefinition&gt; semanticListEntities()

List Entities

### Example

```ts
import {
  Configuration,
  SemanticApi,
} from '';
import type { SemanticListEntitiesRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure OAuth2 access token for authorization: OAuth2PasswordBearer password
    accessToken: "YOUR ACCESS TOKEN",
  });
  const api = new SemanticApi(config);

  try {
    const data = await api.semanticListEntities();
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

[**Array&lt;EntityDefinition&gt;**](EntityDefinition.md)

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


## semanticUpdateEntity

> EntityDefinition semanticUpdateEntity(entityId, entityUpdate)

Update Entity

### Example

```ts
import {
  Configuration,
  SemanticApi,
} from '';
import type { SemanticUpdateEntityRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure OAuth2 access token for authorization: OAuth2PasswordBearer password
    accessToken: "YOUR ACCESS TOKEN",
  });
  const api = new SemanticApi(config);

  const body = {
    // string
    entityId: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
    // EntityUpdate
    entityUpdate: ...,
  } satisfies SemanticUpdateEntityRequest;

  try {
    const data = await api.semanticUpdateEntity(body);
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
| **entityId** | `string` |  | [Defaults to `undefined`] |
| **entityUpdate** | [EntityUpdate](EntityUpdate.md) |  | |

### Return type

[**EntityDefinition**](EntityDefinition.md)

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


## semanticUpdateField

> FieldDefinitionRead semanticUpdateField(entityId, fieldId, fieldUpdate)

Update Field

### Example

```ts
import {
  Configuration,
  SemanticApi,
} from '';
import type { SemanticUpdateFieldRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure OAuth2 access token for authorization: OAuth2PasswordBearer password
    accessToken: "YOUR ACCESS TOKEN",
  });
  const api = new SemanticApi(config);

  const body = {
    // string
    entityId: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
    // string
    fieldId: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
    // FieldUpdate
    fieldUpdate: ...,
  } satisfies SemanticUpdateFieldRequest;

  try {
    const data = await api.semanticUpdateField(body);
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
| **entityId** | `string` |  | [Defaults to `undefined`] |
| **fieldId** | `string` |  | [Defaults to `undefined`] |
| **fieldUpdate** | [FieldUpdate](FieldUpdate.md) |  | |

### Return type

[**FieldDefinitionRead**](FieldDefinitionRead.md)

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


## semanticUpdateRecord

> DynamicRecord semanticUpdateRecord(entityName, recordId, requestBody)

Update Record

### Example

```ts
import {
  Configuration,
  SemanticApi,
} from '';
import type { SemanticUpdateRecordRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure OAuth2 access token for authorization: OAuth2PasswordBearer password
    accessToken: "YOUR ACCESS TOKEN",
  });
  const api = new SemanticApi(config);

  const body = {
    // string
    entityName: entityName_example,
    // string
    recordId: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
    // { [key: string]: any; }
    requestBody: Object,
  } satisfies SemanticUpdateRecordRequest;

  try {
    const data = await api.semanticUpdateRecord(body);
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
| **entityName** | `string` |  | [Defaults to `undefined`] |
| **recordId** | `string` |  | [Defaults to `undefined`] |
| **requestBody** | `{ [key: string]: any; }` |  | |

### Return type

[**DynamicRecord**](DynamicRecord.md)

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

