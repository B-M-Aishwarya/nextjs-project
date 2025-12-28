# HierarchyApi

All URIs are relative to *http://localhost*

| Method | HTTP request | Description |
|------------- | ------------- | -------------|
| [**hierarchyCreateAggregationRole**](HierarchyApi.md#hierarchycreateaggregationrole) | **POST** /api/v1/hierarchy/references/aggregation-roles | Create Aggregation Role |
| [**hierarchyCreateAlarmSeverity**](HierarchyApi.md#hierarchycreatealarmseverity) | **POST** /api/v1/hierarchy/references/alarm-severities | Create Alarm Severity |
| [**hierarchyCreateBindingStrategy**](HierarchyApi.md#hierarchycreatebindingstrategy) | **POST** /api/v1/hierarchy/references/binding-strategies | Create Binding Strategy |
| [**hierarchyCreateDatasource**](HierarchyApi.md#hierarchycreatedatasource) | **POST** /api/v1/hierarchy/datasources | Create Datasource |
| [**hierarchyCreateEquipmentState**](HierarchyApi.md#hierarchycreateequipmentstate) | **POST** /api/v1/hierarchy/references/equipment-states | Create Equipment State |
| [**hierarchyCreateNode**](HierarchyApi.md#hierarchycreatenode) | **POST** /api/v1/hierarchy/nodes | Create Node |
| [**hierarchyCreateNodeTagsBulk**](HierarchyApi.md#hierarchycreatenodetagsbulk) | **POST** /api/v1/hierarchy/nodes/{node_id}/tags/bulk | Create Node Tags Bulk |
| [**hierarchyCreateNodeType**](HierarchyApi.md#hierarchycreatenodetype) | **POST** /api/v1/hierarchy/references/node-types | Create Node Type |
| [**hierarchyCreateParameter**](HierarchyApi.md#hierarchycreateparameter) | **POST** /api/v1/hierarchy/parameters | Create Parameter |
| [**hierarchyCreateParametersBulk**](HierarchyApi.md#hierarchycreateparametersbulk) | **POST** /api/v1/hierarchy/parameters/bulk | Create Parameters Bulk |
| [**hierarchyCreateRule**](HierarchyApi.md#hierarchycreaterule) | **POST** /api/v1/hierarchy/rules | Create Rule |
| [**hierarchyCreateTag**](HierarchyApi.md#hierarchycreatetag) | **POST** /api/v1/hierarchy/tags | Create Tag |
| [**hierarchyCreateTemplate**](HierarchyApi.md#hierarchycreatetemplate) | **POST** /api/v1/hierarchy/templates | Create Template |
| [**hierarchyCreateUniqueNameScope**](HierarchyApi.md#hierarchycreateuniquenamescope) | **POST** /api/v1/hierarchy/references/unique-name-scopes | Create Unique Name Scope |
| [**hierarchyDeleteAggregationRole**](HierarchyApi.md#hierarchydeleteaggregationrole) | **DELETE** /api/v1/hierarchy/references/aggregation-roles/{item_id} | Delete Aggregation Role |
| [**hierarchyDeleteAlarmSeverity**](HierarchyApi.md#hierarchydeletealarmseverity) | **DELETE** /api/v1/hierarchy/references/alarm-severities/{item_id} | Delete Alarm Severity |
| [**hierarchyDeleteBindingStrategy**](HierarchyApi.md#hierarchydeletebindingstrategy) | **DELETE** /api/v1/hierarchy/references/binding-strategies/{item_id} | Delete Binding Strategy |
| [**hierarchyDeleteDatasource**](HierarchyApi.md#hierarchydeletedatasource) | **DELETE** /api/v1/hierarchy/datasources/{item_id} | Delete Datasource |
| [**hierarchyDeleteEquipmentState**](HierarchyApi.md#hierarchydeleteequipmentstate) | **DELETE** /api/v1/hierarchy/references/equipment-states/{item_id} | Delete Equipment State |
| [**hierarchyDeleteNode**](HierarchyApi.md#hierarchydeletenode) | **DELETE** /api/v1/hierarchy/nodes/{item_id} | Delete Node |
| [**hierarchyDeleteNodeType**](HierarchyApi.md#hierarchydeletenodetype) | **DELETE** /api/v1/hierarchy/references/node-types/{item_id} | Delete Node Type |
| [**hierarchyDeleteParameter**](HierarchyApi.md#hierarchydeleteparameter) | **DELETE** /api/v1/hierarchy/parameters/{item_id} | Delete Parameter |
| [**hierarchyDeleteRule**](HierarchyApi.md#hierarchydeleterule) | **DELETE** /api/v1/hierarchy/rules/{item_id} | Delete Rule |
| [**hierarchyDeleteTag**](HierarchyApi.md#hierarchydeletetag) | **DELETE** /api/v1/hierarchy/tags/{item_id} | Delete Tag |
| [**hierarchyDeleteTagsBulk**](HierarchyApi.md#hierarchydeletetagsbulk) | **DELETE** /api/v1/hierarchy/tags_bulk | Delete Tags Bulk |
| [**hierarchyDeleteTemplate**](HierarchyApi.md#hierarchydeletetemplate) | **DELETE** /api/v1/hierarchy/templates/{item_id} | Delete Template |
| [**hierarchyDeleteUniqueNameScope**](HierarchyApi.md#hierarchydeleteuniquenamescope) | **DELETE** /api/v1/hierarchy/references/unique-name-scopes/{item_id} | Delete Unique Name Scope |
| [**hierarchyExportParameters**](HierarchyApi.md#hierarchyexportparameters) | **GET** /api/v1/hierarchy/parameters/export | Export Parameters |
| [**hierarchyImportParameters**](HierarchyApi.md#hierarchyimportparameters) | **POST** /api/v1/hierarchy/parameters/import | Import Parameters |
| [**hierarchyReadAggregationRoles**](HierarchyApi.md#hierarchyreadaggregationroles) | **GET** /api/v1/hierarchy/references/aggregation-roles | Read Aggregation Roles |
| [**hierarchyReadAlarmSeverities**](HierarchyApi.md#hierarchyreadalarmseverities) | **GET** /api/v1/hierarchy/references/alarm-severities | Read Alarm Severities |
| [**hierarchyReadBindingStrategies**](HierarchyApi.md#hierarchyreadbindingstrategies) | **GET** /api/v1/hierarchy/references/binding-strategies | Read Binding Strategies |
| [**hierarchyReadDatasources**](HierarchyApi.md#hierarchyreaddatasources) | **GET** /api/v1/hierarchy/datasources | Read Datasources |
| [**hierarchyReadEquipmentStates**](HierarchyApi.md#hierarchyreadequipmentstates) | **GET** /api/v1/hierarchy/references/equipment-states | Read Equipment States |
| [**hierarchyReadNode**](HierarchyApi.md#hierarchyreadnode) | **GET** /api/v1/hierarchy/nodes/{item_id} | Read Node |
| [**hierarchyReadNodeTypes**](HierarchyApi.md#hierarchyreadnodetypes) | **GET** /api/v1/hierarchy/references/node-types | Read Node Types |
| [**hierarchyReadNodes**](HierarchyApi.md#hierarchyreadnodes) | **GET** /api/v1/hierarchy/nodes | Read Nodes |
| [**hierarchyReadParameters**](HierarchyApi.md#hierarchyreadparameters) | **GET** /api/v1/hierarchy/parameters | Read Parameters |
| [**hierarchyReadRoots**](HierarchyApi.md#hierarchyreadroots) | **GET** /api/v1/hierarchy/nodes/tree | Read Roots |
| [**hierarchyReadRules**](HierarchyApi.md#hierarchyreadrules) | **GET** /api/v1/hierarchy/rules | Read Rules |
| [**hierarchyReadTags**](HierarchyApi.md#hierarchyreadtags) | **GET** /api/v1/hierarchy/tags | Read Tags |
| [**hierarchyReadTemplate**](HierarchyApi.md#hierarchyreadtemplate) | **GET** /api/v1/hierarchy/templates/{item_id} | Read Template |
| [**hierarchyReadTemplates**](HierarchyApi.md#hierarchyreadtemplates) | **GET** /api/v1/hierarchy/templates | Read Templates |
| [**hierarchyReadUniqueNameScopes**](HierarchyApi.md#hierarchyreaduniquenamescopes) | **GET** /api/v1/hierarchy/references/unique-name-scopes | Read Unique Name Scopes |
| [**hierarchyUpdateAggregationRole**](HierarchyApi.md#hierarchyupdateaggregationrole) | **PATCH** /api/v1/hierarchy/references/aggregation-roles/{item_id} | Update Aggregation Role |
| [**hierarchyUpdateAlarmSeverity**](HierarchyApi.md#hierarchyupdatealarmseverity) | **PATCH** /api/v1/hierarchy/references/alarm-severities/{item_id} | Update Alarm Severity |
| [**hierarchyUpdateBindingStrategy**](HierarchyApi.md#hierarchyupdatebindingstrategy) | **PATCH** /api/v1/hierarchy/references/binding-strategies/{item_id} | Update Binding Strategy |
| [**hierarchyUpdateDatasource**](HierarchyApi.md#hierarchyupdatedatasource) | **PATCH** /api/v1/hierarchy/datasources/{item_id} | Update Datasource |
| [**hierarchyUpdateEquipmentState**](HierarchyApi.md#hierarchyupdateequipmentstate) | **PATCH** /api/v1/hierarchy/references/equipment-states/{item_id} | Update Equipment State |
| [**hierarchyUpdateNode**](HierarchyApi.md#hierarchyupdatenode) | **PATCH** /api/v1/hierarchy/nodes/{item_id} | Update Node |
| [**hierarchyUpdateNodeType**](HierarchyApi.md#hierarchyupdatenodetype) | **PATCH** /api/v1/hierarchy/references/node-types/{item_id} | Update Node Type |
| [**hierarchyUpdateParameter**](HierarchyApi.md#hierarchyupdateparameter) | **PATCH** /api/v1/hierarchy/parameters/{item_id} | Update Parameter |
| [**hierarchyUpdateRule**](HierarchyApi.md#hierarchyupdaterule) | **PATCH** /api/v1/hierarchy/rules/{item_id} | Update Rule |
| [**hierarchyUpdateTag**](HierarchyApi.md#hierarchyupdatetag) | **PATCH** /api/v1/hierarchy/tags/{item_id} | Update Tag |
| [**hierarchyUpdateTemplate**](HierarchyApi.md#hierarchyupdatetemplate) | **PATCH** /api/v1/hierarchy/templates/{item_id} | Update Template |
| [**hierarchyUpdateUniqueNameScope**](HierarchyApi.md#hierarchyupdateuniquenamescope) | **PATCH** /api/v1/hierarchy/references/unique-name-scopes/{item_id} | Update Unique Name Scope |



## hierarchyCreateAggregationRole

> RefAggregationRole hierarchyCreateAggregationRole(refAggregationRoleCreate)

Create Aggregation Role

### Example

```ts
import {
  Configuration,
  HierarchyApi,
} from '';
import type { HierarchyCreateAggregationRoleRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const api = new HierarchyApi();

  const body = {
    // RefAggregationRoleCreate
    refAggregationRoleCreate: ...,
  } satisfies HierarchyCreateAggregationRoleRequest;

  try {
    const data = await api.hierarchyCreateAggregationRole(body);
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
| **refAggregationRoleCreate** | [RefAggregationRoleCreate](RefAggregationRoleCreate.md) |  | |

### Return type

[**RefAggregationRole**](RefAggregationRole.md)

### Authorization

No authorization required

### HTTP request headers

- **Content-Type**: `application/json`
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Successful Response |  -  |
| **422** | Validation Error |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## hierarchyCreateAlarmSeverity

> RefAlarmSeverity hierarchyCreateAlarmSeverity(refAlarmSeverityCreate)

Create Alarm Severity

### Example

```ts
import {
  Configuration,
  HierarchyApi,
} from '';
import type { HierarchyCreateAlarmSeverityRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const api = new HierarchyApi();

  const body = {
    // RefAlarmSeverityCreate
    refAlarmSeverityCreate: ...,
  } satisfies HierarchyCreateAlarmSeverityRequest;

  try {
    const data = await api.hierarchyCreateAlarmSeverity(body);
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
| **refAlarmSeverityCreate** | [RefAlarmSeverityCreate](RefAlarmSeverityCreate.md) |  | |

### Return type

[**RefAlarmSeverity**](RefAlarmSeverity.md)

### Authorization

No authorization required

### HTTP request headers

- **Content-Type**: `application/json`
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Successful Response |  -  |
| **422** | Validation Error |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## hierarchyCreateBindingStrategy

> RefTemplateBindingStrategy hierarchyCreateBindingStrategy(refTemplateBindingStrategyCreate)

Create Binding Strategy

### Example

```ts
import {
  Configuration,
  HierarchyApi,
} from '';
import type { HierarchyCreateBindingStrategyRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const api = new HierarchyApi();

  const body = {
    // RefTemplateBindingStrategyCreate
    refTemplateBindingStrategyCreate: ...,
  } satisfies HierarchyCreateBindingStrategyRequest;

  try {
    const data = await api.hierarchyCreateBindingStrategy(body);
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
| **refTemplateBindingStrategyCreate** | [RefTemplateBindingStrategyCreate](RefTemplateBindingStrategyCreate.md) |  | |

### Return type

[**RefTemplateBindingStrategy**](RefTemplateBindingStrategy.md)

### Authorization

No authorization required

### HTTP request headers

- **Content-Type**: `application/json`
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Successful Response |  -  |
| **422** | Validation Error |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## hierarchyCreateDatasource

> TagDatasource hierarchyCreateDatasource(tagDatasourceCreate)

Create Datasource

### Example

```ts
import {
  Configuration,
  HierarchyApi,
} from '';
import type { HierarchyCreateDatasourceRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure OAuth2 access token for authorization: OAuth2PasswordBearer password
    accessToken: "YOUR ACCESS TOKEN",
  });
  const api = new HierarchyApi(config);

  const body = {
    // TagDatasourceCreate
    tagDatasourceCreate: ...,
  } satisfies HierarchyCreateDatasourceRequest;

  try {
    const data = await api.hierarchyCreateDatasource(body);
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
| **tagDatasourceCreate** | [TagDatasourceCreate](TagDatasourceCreate.md) |  | |

### Return type

[**TagDatasource**](TagDatasource.md)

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


## hierarchyCreateEquipmentState

> RefEquipmentState hierarchyCreateEquipmentState(refEquipmentStateCreate)

Create Equipment State

### Example

```ts
import {
  Configuration,
  HierarchyApi,
} from '';
import type { HierarchyCreateEquipmentStateRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const api = new HierarchyApi();

  const body = {
    // RefEquipmentStateCreate
    refEquipmentStateCreate: ...,
  } satisfies HierarchyCreateEquipmentStateRequest;

  try {
    const data = await api.hierarchyCreateEquipmentState(body);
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
| **refEquipmentStateCreate** | [RefEquipmentStateCreate](RefEquipmentStateCreate.md) |  | |

### Return type

[**RefEquipmentState**](RefEquipmentState.md)

### Authorization

No authorization required

### HTTP request headers

- **Content-Type**: `application/json`
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Successful Response |  -  |
| **422** | Validation Error |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## hierarchyCreateNode

> HierarchyNodePublic hierarchyCreateNode(hierarchyNodeCreate)

Create Node

### Example

```ts
import {
  Configuration,
  HierarchyApi,
} from '';
import type { HierarchyCreateNodeRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure OAuth2 access token for authorization: OAuth2PasswordBearer password
    accessToken: "YOUR ACCESS TOKEN",
  });
  const api = new HierarchyApi(config);

  const body = {
    // HierarchyNodeCreate
    hierarchyNodeCreate: ...,
  } satisfies HierarchyCreateNodeRequest;

  try {
    const data = await api.hierarchyCreateNode(body);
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
| **hierarchyNodeCreate** | [HierarchyNodeCreate](HierarchyNodeCreate.md) |  | |

### Return type

[**HierarchyNodePublic**](HierarchyNodePublic.md)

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


## hierarchyCreateNodeTagsBulk

> Array&lt;Tag&gt; hierarchyCreateNodeTagsBulk(nodeId, tagBulkAssign)

Create Node Tags Bulk

### Example

```ts
import {
  Configuration,
  HierarchyApi,
} from '';
import type { HierarchyCreateNodeTagsBulkRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const api = new HierarchyApi();

  const body = {
    // string
    nodeId: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
    // TagBulkAssign
    tagBulkAssign: ...,
  } satisfies HierarchyCreateNodeTagsBulkRequest;

  try {
    const data = await api.hierarchyCreateNodeTagsBulk(body);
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
| **nodeId** | `string` |  | [Defaults to `undefined`] |
| **tagBulkAssign** | [TagBulkAssign](TagBulkAssign.md) |  | |

### Return type

[**Array&lt;Tag&gt;**](Tag.md)

### Authorization

No authorization required

### HTTP request headers

- **Content-Type**: `application/json`
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Successful Response |  -  |
| **422** | Validation Error |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## hierarchyCreateNodeType

> RefNodeType hierarchyCreateNodeType(refNodeTypeCreate)

Create Node Type

### Example

```ts
import {
  Configuration,
  HierarchyApi,
} from '';
import type { HierarchyCreateNodeTypeRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure OAuth2 access token for authorization: OAuth2PasswordBearer password
    accessToken: "YOUR ACCESS TOKEN",
  });
  const api = new HierarchyApi(config);

  const body = {
    // RefNodeTypeCreate
    refNodeTypeCreate: ...,
  } satisfies HierarchyCreateNodeTypeRequest;

  try {
    const data = await api.hierarchyCreateNodeType(body);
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
| **refNodeTypeCreate** | [RefNodeTypeCreate](RefNodeTypeCreate.md) |  | |

### Return type

[**RefNodeType**](RefNodeType.md)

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


## hierarchyCreateParameter

> Parameter hierarchyCreateParameter(parameterCreate)

Create Parameter

### Example

```ts
import {
  Configuration,
  HierarchyApi,
} from '';
import type { HierarchyCreateParameterRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure OAuth2 access token for authorization: OAuth2PasswordBearer password
    accessToken: "YOUR ACCESS TOKEN",
  });
  const api = new HierarchyApi(config);

  const body = {
    // ParameterCreate
    parameterCreate: ...,
  } satisfies HierarchyCreateParameterRequest;

  try {
    const data = await api.hierarchyCreateParameter(body);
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
| **parameterCreate** | [ParameterCreate](ParameterCreate.md) |  | |

### Return type

[**Parameter**](Parameter.md)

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


## hierarchyCreateParametersBulk

> { [key: string]: any; } hierarchyCreateParametersBulk(parameterCreate)

Create Parameters Bulk

Bulk create parameters. Skips duplicates based on code if they exist.

### Example

```ts
import {
  Configuration,
  HierarchyApi,
} from '';
import type { HierarchyCreateParametersBulkRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure OAuth2 access token for authorization: OAuth2PasswordBearer password
    accessToken: "YOUR ACCESS TOKEN",
  });
  const api = new HierarchyApi(config);

  const body = {
    // Array<ParameterCreate>
    parameterCreate: ...,
  } satisfies HierarchyCreateParametersBulkRequest;

  try {
    const data = await api.hierarchyCreateParametersBulk(body);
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
| **parameterCreate** | `Array<ParameterCreate>` |  | |

### Return type

**{ [key: string]: any; }**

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


## hierarchyCreateRule

> RuleDefinition hierarchyCreateRule(ruleDefinitionCreate)

Create Rule

### Example

```ts
import {
  Configuration,
  HierarchyApi,
} from '';
import type { HierarchyCreateRuleRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure OAuth2 access token for authorization: OAuth2PasswordBearer password
    accessToken: "YOUR ACCESS TOKEN",
  });
  const api = new HierarchyApi(config);

  const body = {
    // RuleDefinitionCreate
    ruleDefinitionCreate: ...,
  } satisfies HierarchyCreateRuleRequest;

  try {
    const data = await api.hierarchyCreateRule(body);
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
| **ruleDefinitionCreate** | [RuleDefinitionCreate](RuleDefinitionCreate.md) |  | |

### Return type

[**RuleDefinition**](RuleDefinition.md)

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


## hierarchyCreateTag

> Tag hierarchyCreateTag(tagCreate)

Create Tag

### Example

```ts
import {
  Configuration,
  HierarchyApi,
} from '';
import type { HierarchyCreateTagRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure OAuth2 access token for authorization: OAuth2PasswordBearer password
    accessToken: "YOUR ACCESS TOKEN",
  });
  const api = new HierarchyApi(config);

  const body = {
    // TagCreate
    tagCreate: ...,
  } satisfies HierarchyCreateTagRequest;

  try {
    const data = await api.hierarchyCreateTag(body);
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
| **tagCreate** | [TagCreate](TagCreate.md) |  | |

### Return type

[**Tag**](Tag.md)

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


## hierarchyCreateTemplate

> NodeTemplate hierarchyCreateTemplate(nodeTemplateCreate)

Create Template

### Example

```ts
import {
  Configuration,
  HierarchyApi,
} from '';
import type { HierarchyCreateTemplateRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure OAuth2 access token for authorization: OAuth2PasswordBearer password
    accessToken: "YOUR ACCESS TOKEN",
  });
  const api = new HierarchyApi(config);

  const body = {
    // NodeTemplateCreate
    nodeTemplateCreate: ...,
  } satisfies HierarchyCreateTemplateRequest;

  try {
    const data = await api.hierarchyCreateTemplate(body);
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
| **nodeTemplateCreate** | [NodeTemplateCreate](NodeTemplateCreate.md) |  | |

### Return type

[**NodeTemplate**](NodeTemplate.md)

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


## hierarchyCreateUniqueNameScope

> RefUniqueNameScope hierarchyCreateUniqueNameScope(refUniqueNameScopeCreate)

Create Unique Name Scope

### Example

```ts
import {
  Configuration,
  HierarchyApi,
} from '';
import type { HierarchyCreateUniqueNameScopeRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const api = new HierarchyApi();

  const body = {
    // RefUniqueNameScopeCreate
    refUniqueNameScopeCreate: ...,
  } satisfies HierarchyCreateUniqueNameScopeRequest;

  try {
    const data = await api.hierarchyCreateUniqueNameScope(body);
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
| **refUniqueNameScopeCreate** | [RefUniqueNameScopeCreate](RefUniqueNameScopeCreate.md) |  | |

### Return type

[**RefUniqueNameScope**](RefUniqueNameScope.md)

### Authorization

No authorization required

### HTTP request headers

- **Content-Type**: `application/json`
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Successful Response |  -  |
| **422** | Validation Error |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## hierarchyDeleteAggregationRole

> any hierarchyDeleteAggregationRole(itemId)

Delete Aggregation Role

### Example

```ts
import {
  Configuration,
  HierarchyApi,
} from '';
import type { HierarchyDeleteAggregationRoleRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure OAuth2 access token for authorization: OAuth2PasswordBearer password
    accessToken: "YOUR ACCESS TOKEN",
  });
  const api = new HierarchyApi(config);

  const body = {
    // string
    itemId: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
  } satisfies HierarchyDeleteAggregationRoleRequest;

  try {
    const data = await api.hierarchyDeleteAggregationRole(body);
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
| **itemId** | `string` |  | [Defaults to `undefined`] |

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


## hierarchyDeleteAlarmSeverity

> any hierarchyDeleteAlarmSeverity(itemId)

Delete Alarm Severity

### Example

```ts
import {
  Configuration,
  HierarchyApi,
} from '';
import type { HierarchyDeleteAlarmSeverityRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure OAuth2 access token for authorization: OAuth2PasswordBearer password
    accessToken: "YOUR ACCESS TOKEN",
  });
  const api = new HierarchyApi(config);

  const body = {
    // string
    itemId: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
  } satisfies HierarchyDeleteAlarmSeverityRequest;

  try {
    const data = await api.hierarchyDeleteAlarmSeverity(body);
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
| **itemId** | `string` |  | [Defaults to `undefined`] |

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


## hierarchyDeleteBindingStrategy

> any hierarchyDeleteBindingStrategy(itemId)

Delete Binding Strategy

### Example

```ts
import {
  Configuration,
  HierarchyApi,
} from '';
import type { HierarchyDeleteBindingStrategyRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure OAuth2 access token for authorization: OAuth2PasswordBearer password
    accessToken: "YOUR ACCESS TOKEN",
  });
  const api = new HierarchyApi(config);

  const body = {
    // string
    itemId: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
  } satisfies HierarchyDeleteBindingStrategyRequest;

  try {
    const data = await api.hierarchyDeleteBindingStrategy(body);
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
| **itemId** | `string` |  | [Defaults to `undefined`] |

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


## hierarchyDeleteDatasource

> any hierarchyDeleteDatasource(itemId)

Delete Datasource

### Example

```ts
import {
  Configuration,
  HierarchyApi,
} from '';
import type { HierarchyDeleteDatasourceRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure OAuth2 access token for authorization: OAuth2PasswordBearer password
    accessToken: "YOUR ACCESS TOKEN",
  });
  const api = new HierarchyApi(config);

  const body = {
    // string
    itemId: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
  } satisfies HierarchyDeleteDatasourceRequest;

  try {
    const data = await api.hierarchyDeleteDatasource(body);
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
| **itemId** | `string` |  | [Defaults to `undefined`] |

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


## hierarchyDeleteEquipmentState

> any hierarchyDeleteEquipmentState(itemId)

Delete Equipment State

### Example

```ts
import {
  Configuration,
  HierarchyApi,
} from '';
import type { HierarchyDeleteEquipmentStateRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure OAuth2 access token for authorization: OAuth2PasswordBearer password
    accessToken: "YOUR ACCESS TOKEN",
  });
  const api = new HierarchyApi(config);

  const body = {
    // string
    itemId: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
  } satisfies HierarchyDeleteEquipmentStateRequest;

  try {
    const data = await api.hierarchyDeleteEquipmentState(body);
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
| **itemId** | `string` |  | [Defaults to `undefined`] |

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


## hierarchyDeleteNode

> any hierarchyDeleteNode(itemId)

Delete Node

### Example

```ts
import {
  Configuration,
  HierarchyApi,
} from '';
import type { HierarchyDeleteNodeRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure OAuth2 access token for authorization: OAuth2PasswordBearer password
    accessToken: "YOUR ACCESS TOKEN",
  });
  const api = new HierarchyApi(config);

  const body = {
    // string
    itemId: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
  } satisfies HierarchyDeleteNodeRequest;

  try {
    const data = await api.hierarchyDeleteNode(body);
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
| **itemId** | `string` |  | [Defaults to `undefined`] |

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


## hierarchyDeleteNodeType

> any hierarchyDeleteNodeType(itemId)

Delete Node Type

### Example

```ts
import {
  Configuration,
  HierarchyApi,
} from '';
import type { HierarchyDeleteNodeTypeRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure OAuth2 access token for authorization: OAuth2PasswordBearer password
    accessToken: "YOUR ACCESS TOKEN",
  });
  const api = new HierarchyApi(config);

  const body = {
    // string
    itemId: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
  } satisfies HierarchyDeleteNodeTypeRequest;

  try {
    const data = await api.hierarchyDeleteNodeType(body);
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
| **itemId** | `string` |  | [Defaults to `undefined`] |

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


## hierarchyDeleteParameter

> any hierarchyDeleteParameter(itemId)

Delete Parameter

### Example

```ts
import {
  Configuration,
  HierarchyApi,
} from '';
import type { HierarchyDeleteParameterRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure OAuth2 access token for authorization: OAuth2PasswordBearer password
    accessToken: "YOUR ACCESS TOKEN",
  });
  const api = new HierarchyApi(config);

  const body = {
    // string
    itemId: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
  } satisfies HierarchyDeleteParameterRequest;

  try {
    const data = await api.hierarchyDeleteParameter(body);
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
| **itemId** | `string` |  | [Defaults to `undefined`] |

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


## hierarchyDeleteRule

> any hierarchyDeleteRule(itemId)

Delete Rule

### Example

```ts
import {
  Configuration,
  HierarchyApi,
} from '';
import type { HierarchyDeleteRuleRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure OAuth2 access token for authorization: OAuth2PasswordBearer password
    accessToken: "YOUR ACCESS TOKEN",
  });
  const api = new HierarchyApi(config);

  const body = {
    // string
    itemId: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
  } satisfies HierarchyDeleteRuleRequest;

  try {
    const data = await api.hierarchyDeleteRule(body);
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
| **itemId** | `string` |  | [Defaults to `undefined`] |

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


## hierarchyDeleteTag

> any hierarchyDeleteTag(itemId)

Delete Tag

### Example

```ts
import {
  Configuration,
  HierarchyApi,
} from '';
import type { HierarchyDeleteTagRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure OAuth2 access token for authorization: OAuth2PasswordBearer password
    accessToken: "YOUR ACCESS TOKEN",
  });
  const api = new HierarchyApi(config);

  const body = {
    // string
    itemId: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
  } satisfies HierarchyDeleteTagRequest;

  try {
    const data = await api.hierarchyDeleteTag(body);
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
| **itemId** | `string` |  | [Defaults to `undefined`] |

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


## hierarchyDeleteTagsBulk

> any hierarchyDeleteTagsBulk(requestBody)

Delete Tags Bulk

### Example

```ts
import {
  Configuration,
  HierarchyApi,
} from '';
import type { HierarchyDeleteTagsBulkRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure OAuth2 access token for authorization: OAuth2PasswordBearer password
    accessToken: "YOUR ACCESS TOKEN",
  });
  const api = new HierarchyApi(config);

  const body = {
    // Array<string>
    requestBody: ...,
  } satisfies HierarchyDeleteTagsBulkRequest;

  try {
    const data = await api.hierarchyDeleteTagsBulk(body);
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
| **requestBody** | `Array<string>` |  | |

### Return type

**any**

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


## hierarchyDeleteTemplate

> any hierarchyDeleteTemplate(itemId)

Delete Template

### Example

```ts
import {
  Configuration,
  HierarchyApi,
} from '';
import type { HierarchyDeleteTemplateRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure OAuth2 access token for authorization: OAuth2PasswordBearer password
    accessToken: "YOUR ACCESS TOKEN",
  });
  const api = new HierarchyApi(config);

  const body = {
    // string
    itemId: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
  } satisfies HierarchyDeleteTemplateRequest;

  try {
    const data = await api.hierarchyDeleteTemplate(body);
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
| **itemId** | `string` |  | [Defaults to `undefined`] |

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


## hierarchyDeleteUniqueNameScope

> any hierarchyDeleteUniqueNameScope(itemId)

Delete Unique Name Scope

### Example

```ts
import {
  Configuration,
  HierarchyApi,
} from '';
import type { HierarchyDeleteUniqueNameScopeRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure OAuth2 access token for authorization: OAuth2PasswordBearer password
    accessToken: "YOUR ACCESS TOKEN",
  });
  const api = new HierarchyApi(config);

  const body = {
    // string
    itemId: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
  } satisfies HierarchyDeleteUniqueNameScopeRequest;

  try {
    const data = await api.hierarchyDeleteUniqueNameScope(body);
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
| **itemId** | `string` |  | [Defaults to `undefined`] |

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


## hierarchyExportParameters

> any hierarchyExportParameters()

Export Parameters

Export all parameters as a CSV file.

### Example

```ts
import {
  Configuration,
  HierarchyApi,
} from '';
import type { HierarchyExportParametersRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure OAuth2 access token for authorization: OAuth2PasswordBearer password
    accessToken: "YOUR ACCESS TOKEN",
  });
  const api = new HierarchyApi(config);

  try {
    const data = await api.hierarchyExportParameters();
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


## hierarchyImportParameters

> any hierarchyImportParameters(file)

Import Parameters

Import parameters from CSV. Skips existing codes. Columns expected: code, data_type, uom, oee_role

### Example

```ts
import {
  Configuration,
  HierarchyApi,
} from '';
import type { HierarchyImportParametersRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure OAuth2 access token for authorization: OAuth2PasswordBearer password
    accessToken: "YOUR ACCESS TOKEN",
  });
  const api = new HierarchyApi(config);

  const body = {
    // Blob
    file: BINARY_DATA_HERE,
  } satisfies HierarchyImportParametersRequest;

  try {
    const data = await api.hierarchyImportParameters(body);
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
| **file** | `Blob` |  | [Defaults to `undefined`] |

### Return type

**any**

### Authorization

[OAuth2PasswordBearer password](../README.md#OAuth2PasswordBearer-password)

### HTTP request headers

- **Content-Type**: `multipart/form-data`
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Successful Response |  -  |
| **422** | Validation Error |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## hierarchyReadAggregationRoles

> Array&lt;RefAggregationRole&gt; hierarchyReadAggregationRoles(skip, limit)

Read Aggregation Roles

### Example

```ts
import {
  Configuration,
  HierarchyApi,
} from '';
import type { HierarchyReadAggregationRolesRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const api = new HierarchyApi();

  const body = {
    // number (optional)
    skip: 56,
    // number (optional)
    limit: 56,
  } satisfies HierarchyReadAggregationRolesRequest;

  try {
    const data = await api.hierarchyReadAggregationRoles(body);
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
| **skip** | `number` |  | [Optional] [Defaults to `0`] |
| **limit** | `number` |  | [Optional] [Defaults to `100`] |

### Return type

[**Array&lt;RefAggregationRole&gt;**](RefAggregationRole.md)

### Authorization

No authorization required

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Successful Response |  -  |
| **422** | Validation Error |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## hierarchyReadAlarmSeverities

> Array&lt;RefAlarmSeverity&gt; hierarchyReadAlarmSeverities(skip, limit)

Read Alarm Severities

### Example

```ts
import {
  Configuration,
  HierarchyApi,
} from '';
import type { HierarchyReadAlarmSeveritiesRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const api = new HierarchyApi();

  const body = {
    // number (optional)
    skip: 56,
    // number (optional)
    limit: 56,
  } satisfies HierarchyReadAlarmSeveritiesRequest;

  try {
    const data = await api.hierarchyReadAlarmSeverities(body);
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
| **skip** | `number` |  | [Optional] [Defaults to `0`] |
| **limit** | `number` |  | [Optional] [Defaults to `100`] |

### Return type

[**Array&lt;RefAlarmSeverity&gt;**](RefAlarmSeverity.md)

### Authorization

No authorization required

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Successful Response |  -  |
| **422** | Validation Error |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## hierarchyReadBindingStrategies

> Array&lt;RefTemplateBindingStrategy&gt; hierarchyReadBindingStrategies(skip, limit)

Read Binding Strategies

### Example

```ts
import {
  Configuration,
  HierarchyApi,
} from '';
import type { HierarchyReadBindingStrategiesRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const api = new HierarchyApi();

  const body = {
    // number (optional)
    skip: 56,
    // number (optional)
    limit: 56,
  } satisfies HierarchyReadBindingStrategiesRequest;

  try {
    const data = await api.hierarchyReadBindingStrategies(body);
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
| **skip** | `number` |  | [Optional] [Defaults to `0`] |
| **limit** | `number` |  | [Optional] [Defaults to `100`] |

### Return type

[**Array&lt;RefTemplateBindingStrategy&gt;**](RefTemplateBindingStrategy.md)

### Authorization

No authorization required

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Successful Response |  -  |
| **422** | Validation Error |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## hierarchyReadDatasources

> Array&lt;TagDatasource&gt; hierarchyReadDatasources(skip, limit)

Read Datasources

### Example

```ts
import {
  Configuration,
  HierarchyApi,
} from '';
import type { HierarchyReadDatasourcesRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const api = new HierarchyApi();

  const body = {
    // number (optional)
    skip: 56,
    // number (optional)
    limit: 56,
  } satisfies HierarchyReadDatasourcesRequest;

  try {
    const data = await api.hierarchyReadDatasources(body);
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
| **skip** | `number` |  | [Optional] [Defaults to `0`] |
| **limit** | `number` |  | [Optional] [Defaults to `100`] |

### Return type

[**Array&lt;TagDatasource&gt;**](TagDatasource.md)

### Authorization

No authorization required

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Successful Response |  -  |
| **422** | Validation Error |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## hierarchyReadEquipmentStates

> Array&lt;RefEquipmentState&gt; hierarchyReadEquipmentStates(skip, limit)

Read Equipment States

### Example

```ts
import {
  Configuration,
  HierarchyApi,
} from '';
import type { HierarchyReadEquipmentStatesRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const api = new HierarchyApi();

  const body = {
    // number (optional)
    skip: 56,
    // number (optional)
    limit: 56,
  } satisfies HierarchyReadEquipmentStatesRequest;

  try {
    const data = await api.hierarchyReadEquipmentStates(body);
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
| **skip** | `number` |  | [Optional] [Defaults to `0`] |
| **limit** | `number` |  | [Optional] [Defaults to `100`] |

### Return type

[**Array&lt;RefEquipmentState&gt;**](RefEquipmentState.md)

### Authorization

No authorization required

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Successful Response |  -  |
| **422** | Validation Error |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## hierarchyReadNode

> HierarchyNodePublic hierarchyReadNode(itemId)

Read Node

### Example

```ts
import {
  Configuration,
  HierarchyApi,
} from '';
import type { HierarchyReadNodeRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const api = new HierarchyApi();

  const body = {
    // string
    itemId: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
  } satisfies HierarchyReadNodeRequest;

  try {
    const data = await api.hierarchyReadNode(body);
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
| **itemId** | `string` |  | [Defaults to `undefined`] |

### Return type

[**HierarchyNodePublic**](HierarchyNodePublic.md)

### Authorization

No authorization required

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Successful Response |  -  |
| **422** | Validation Error |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## hierarchyReadNodeTypes

> Array&lt;RefNodeType&gt; hierarchyReadNodeTypes(skip, limit)

Read Node Types

### Example

```ts
import {
  Configuration,
  HierarchyApi,
} from '';
import type { HierarchyReadNodeTypesRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const api = new HierarchyApi();

  const body = {
    // number (optional)
    skip: 56,
    // number (optional)
    limit: 56,
  } satisfies HierarchyReadNodeTypesRequest;

  try {
    const data = await api.hierarchyReadNodeTypes(body);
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
| **skip** | `number` |  | [Optional] [Defaults to `0`] |
| **limit** | `number` |  | [Optional] [Defaults to `100`] |

### Return type

[**Array&lt;RefNodeType&gt;**](RefNodeType.md)

### Authorization

No authorization required

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Successful Response |  -  |
| **422** | Validation Error |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## hierarchyReadNodes

> Array&lt;HierarchyNodePublic&gt; hierarchyReadNodes(skip, limit, parentId)

Read Nodes

### Example

```ts
import {
  Configuration,
  HierarchyApi,
} from '';
import type { HierarchyReadNodesRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const api = new HierarchyApi();

  const body = {
    // number (optional)
    skip: 56,
    // number (optional)
    limit: 56,
    // string (optional)
    parentId: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
  } satisfies HierarchyReadNodesRequest;

  try {
    const data = await api.hierarchyReadNodes(body);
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
| **skip** | `number` |  | [Optional] [Defaults to `0`] |
| **limit** | `number` |  | [Optional] [Defaults to `100`] |
| **parentId** | `string` |  | [Optional] [Defaults to `undefined`] |

### Return type

[**Array&lt;HierarchyNodePublic&gt;**](HierarchyNodePublic.md)

### Authorization

No authorization required

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Successful Response |  -  |
| **422** | Validation Error |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## hierarchyReadParameters

> Array&lt;Parameter&gt; hierarchyReadParameters(skip, limit)

Read Parameters

### Example

```ts
import {
  Configuration,
  HierarchyApi,
} from '';
import type { HierarchyReadParametersRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const api = new HierarchyApi();

  const body = {
    // number (optional)
    skip: 56,
    // number (optional)
    limit: 56,
  } satisfies HierarchyReadParametersRequest;

  try {
    const data = await api.hierarchyReadParameters(body);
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
| **skip** | `number` |  | [Optional] [Defaults to `0`] |
| **limit** | `number` |  | [Optional] [Defaults to `100`] |

### Return type

[**Array&lt;Parameter&gt;**](Parameter.md)

### Authorization

No authorization required

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Successful Response |  -  |
| **422** | Validation Error |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## hierarchyReadRoots

> Array&lt;HierarchyNodePublic&gt; hierarchyReadRoots()

Read Roots

Fetch only the root nodes (where parent_id is NULL). Used for Lazy Loading the hierarchy tree.

### Example

```ts
import {
  Configuration,
  HierarchyApi,
} from '';
import type { HierarchyReadRootsRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const api = new HierarchyApi();

  try {
    const data = await api.hierarchyReadRoots();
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

[**Array&lt;HierarchyNodePublic&gt;**](HierarchyNodePublic.md)

### Authorization

No authorization required

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Successful Response |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## hierarchyReadRules

> Array&lt;RuleDefinition&gt; hierarchyReadRules(skip, limit)

Read Rules

### Example

```ts
import {
  Configuration,
  HierarchyApi,
} from '';
import type { HierarchyReadRulesRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const api = new HierarchyApi();

  const body = {
    // number (optional)
    skip: 56,
    // number (optional)
    limit: 56,
  } satisfies HierarchyReadRulesRequest;

  try {
    const data = await api.hierarchyReadRules(body);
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
| **skip** | `number` |  | [Optional] [Defaults to `0`] |
| **limit** | `number` |  | [Optional] [Defaults to `100`] |

### Return type

[**Array&lt;RuleDefinition&gt;**](RuleDefinition.md)

### Authorization

No authorization required

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Successful Response |  -  |
| **422** | Validation Error |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## hierarchyReadTags

> Array&lt;Tag&gt; hierarchyReadTags(skip, limit, nodeId)

Read Tags

### Example

```ts
import {
  Configuration,
  HierarchyApi,
} from '';
import type { HierarchyReadTagsRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const api = new HierarchyApi();

  const body = {
    // number (optional)
    skip: 56,
    // number (optional)
    limit: 56,
    // string (optional)
    nodeId: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
  } satisfies HierarchyReadTagsRequest;

  try {
    const data = await api.hierarchyReadTags(body);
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
| **skip** | `number` |  | [Optional] [Defaults to `0`] |
| **limit** | `number` |  | [Optional] [Defaults to `100`] |
| **nodeId** | `string` |  | [Optional] [Defaults to `undefined`] |

### Return type

[**Array&lt;Tag&gt;**](Tag.md)

### Authorization

No authorization required

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Successful Response |  -  |
| **422** | Validation Error |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## hierarchyReadTemplate

> NodeTemplateDetail hierarchyReadTemplate(itemId)

Read Template

### Example

```ts
import {
  Configuration,
  HierarchyApi,
} from '';
import type { HierarchyReadTemplateRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const api = new HierarchyApi();

  const body = {
    // string
    itemId: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
  } satisfies HierarchyReadTemplateRequest;

  try {
    const data = await api.hierarchyReadTemplate(body);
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
| **itemId** | `string` |  | [Defaults to `undefined`] |

### Return type

[**NodeTemplateDetail**](NodeTemplateDetail.md)

### Authorization

No authorization required

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Successful Response |  -  |
| **422** | Validation Error |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## hierarchyReadTemplates

> Array&lt;NodeTemplate&gt; hierarchyReadTemplates(skip, limit)

Read Templates

### Example

```ts
import {
  Configuration,
  HierarchyApi,
} from '';
import type { HierarchyReadTemplatesRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const api = new HierarchyApi();

  const body = {
    // number (optional)
    skip: 56,
    // number (optional)
    limit: 56,
  } satisfies HierarchyReadTemplatesRequest;

  try {
    const data = await api.hierarchyReadTemplates(body);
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
| **skip** | `number` |  | [Optional] [Defaults to `0`] |
| **limit** | `number` |  | [Optional] [Defaults to `100`] |

### Return type

[**Array&lt;NodeTemplate&gt;**](NodeTemplate.md)

### Authorization

No authorization required

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Successful Response |  -  |
| **422** | Validation Error |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## hierarchyReadUniqueNameScopes

> Array&lt;RefUniqueNameScope&gt; hierarchyReadUniqueNameScopes(skip, limit)

Read Unique Name Scopes

### Example

```ts
import {
  Configuration,
  HierarchyApi,
} from '';
import type { HierarchyReadUniqueNameScopesRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const api = new HierarchyApi();

  const body = {
    // number (optional)
    skip: 56,
    // number (optional)
    limit: 56,
  } satisfies HierarchyReadUniqueNameScopesRequest;

  try {
    const data = await api.hierarchyReadUniqueNameScopes(body);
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
| **skip** | `number` |  | [Optional] [Defaults to `0`] |
| **limit** | `number` |  | [Optional] [Defaults to `100`] |

### Return type

[**Array&lt;RefUniqueNameScope&gt;**](RefUniqueNameScope.md)

### Authorization

No authorization required

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Successful Response |  -  |
| **422** | Validation Error |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## hierarchyUpdateAggregationRole

> RefAggregationRole hierarchyUpdateAggregationRole(itemId, refAggregationRoleUpdate)

Update Aggregation Role

### Example

```ts
import {
  Configuration,
  HierarchyApi,
} from '';
import type { HierarchyUpdateAggregationRoleRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure OAuth2 access token for authorization: OAuth2PasswordBearer password
    accessToken: "YOUR ACCESS TOKEN",
  });
  const api = new HierarchyApi(config);

  const body = {
    // string
    itemId: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
    // RefAggregationRoleUpdate
    refAggregationRoleUpdate: ...,
  } satisfies HierarchyUpdateAggregationRoleRequest;

  try {
    const data = await api.hierarchyUpdateAggregationRole(body);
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
| **itemId** | `string` |  | [Defaults to `undefined`] |
| **refAggregationRoleUpdate** | [RefAggregationRoleUpdate](RefAggregationRoleUpdate.md) |  | |

### Return type

[**RefAggregationRole**](RefAggregationRole.md)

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


## hierarchyUpdateAlarmSeverity

> RefAlarmSeverity hierarchyUpdateAlarmSeverity(itemId, refAlarmSeverityUpdate)

Update Alarm Severity

### Example

```ts
import {
  Configuration,
  HierarchyApi,
} from '';
import type { HierarchyUpdateAlarmSeverityRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure OAuth2 access token for authorization: OAuth2PasswordBearer password
    accessToken: "YOUR ACCESS TOKEN",
  });
  const api = new HierarchyApi(config);

  const body = {
    // string
    itemId: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
    // RefAlarmSeverityUpdate
    refAlarmSeverityUpdate: ...,
  } satisfies HierarchyUpdateAlarmSeverityRequest;

  try {
    const data = await api.hierarchyUpdateAlarmSeverity(body);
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
| **itemId** | `string` |  | [Defaults to `undefined`] |
| **refAlarmSeverityUpdate** | [RefAlarmSeverityUpdate](RefAlarmSeverityUpdate.md) |  | |

### Return type

[**RefAlarmSeverity**](RefAlarmSeverity.md)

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


## hierarchyUpdateBindingStrategy

> RefTemplateBindingStrategy hierarchyUpdateBindingStrategy(itemId, refTemplateBindingStrategyUpdate)

Update Binding Strategy

### Example

```ts
import {
  Configuration,
  HierarchyApi,
} from '';
import type { HierarchyUpdateBindingStrategyRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure OAuth2 access token for authorization: OAuth2PasswordBearer password
    accessToken: "YOUR ACCESS TOKEN",
  });
  const api = new HierarchyApi(config);

  const body = {
    // string
    itemId: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
    // RefTemplateBindingStrategyUpdate
    refTemplateBindingStrategyUpdate: ...,
  } satisfies HierarchyUpdateBindingStrategyRequest;

  try {
    const data = await api.hierarchyUpdateBindingStrategy(body);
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
| **itemId** | `string` |  | [Defaults to `undefined`] |
| **refTemplateBindingStrategyUpdate** | [RefTemplateBindingStrategyUpdate](RefTemplateBindingStrategyUpdate.md) |  | |

### Return type

[**RefTemplateBindingStrategy**](RefTemplateBindingStrategy.md)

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


## hierarchyUpdateDatasource

> TagDatasource hierarchyUpdateDatasource(itemId, tagDatasourceUpdate)

Update Datasource

### Example

```ts
import {
  Configuration,
  HierarchyApi,
} from '';
import type { HierarchyUpdateDatasourceRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure OAuth2 access token for authorization: OAuth2PasswordBearer password
    accessToken: "YOUR ACCESS TOKEN",
  });
  const api = new HierarchyApi(config);

  const body = {
    // string
    itemId: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
    // TagDatasourceUpdate
    tagDatasourceUpdate: ...,
  } satisfies HierarchyUpdateDatasourceRequest;

  try {
    const data = await api.hierarchyUpdateDatasource(body);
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
| **itemId** | `string` |  | [Defaults to `undefined`] |
| **tagDatasourceUpdate** | [TagDatasourceUpdate](TagDatasourceUpdate.md) |  | |

### Return type

[**TagDatasource**](TagDatasource.md)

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


## hierarchyUpdateEquipmentState

> RefEquipmentState hierarchyUpdateEquipmentState(itemId, refEquipmentStateUpdate)

Update Equipment State

### Example

```ts
import {
  Configuration,
  HierarchyApi,
} from '';
import type { HierarchyUpdateEquipmentStateRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure OAuth2 access token for authorization: OAuth2PasswordBearer password
    accessToken: "YOUR ACCESS TOKEN",
  });
  const api = new HierarchyApi(config);

  const body = {
    // string
    itemId: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
    // RefEquipmentStateUpdate
    refEquipmentStateUpdate: ...,
  } satisfies HierarchyUpdateEquipmentStateRequest;

  try {
    const data = await api.hierarchyUpdateEquipmentState(body);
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
| **itemId** | `string` |  | [Defaults to `undefined`] |
| **refEquipmentStateUpdate** | [RefEquipmentStateUpdate](RefEquipmentStateUpdate.md) |  | |

### Return type

[**RefEquipmentState**](RefEquipmentState.md)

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


## hierarchyUpdateNode

> HierarchyNodePublic hierarchyUpdateNode(itemId, hierarchyNodeUpdate)

Update Node

### Example

```ts
import {
  Configuration,
  HierarchyApi,
} from '';
import type { HierarchyUpdateNodeRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure OAuth2 access token for authorization: OAuth2PasswordBearer password
    accessToken: "YOUR ACCESS TOKEN",
  });
  const api = new HierarchyApi(config);

  const body = {
    // string
    itemId: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
    // HierarchyNodeUpdate
    hierarchyNodeUpdate: ...,
  } satisfies HierarchyUpdateNodeRequest;

  try {
    const data = await api.hierarchyUpdateNode(body);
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
| **itemId** | `string` |  | [Defaults to `undefined`] |
| **hierarchyNodeUpdate** | [HierarchyNodeUpdate](HierarchyNodeUpdate.md) |  | |

### Return type

[**HierarchyNodePublic**](HierarchyNodePublic.md)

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


## hierarchyUpdateNodeType

> RefNodeType hierarchyUpdateNodeType(itemId, refNodeTypeUpdate)

Update Node Type

### Example

```ts
import {
  Configuration,
  HierarchyApi,
} from '';
import type { HierarchyUpdateNodeTypeRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure OAuth2 access token for authorization: OAuth2PasswordBearer password
    accessToken: "YOUR ACCESS TOKEN",
  });
  const api = new HierarchyApi(config);

  const body = {
    // string
    itemId: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
    // RefNodeTypeUpdate
    refNodeTypeUpdate: ...,
  } satisfies HierarchyUpdateNodeTypeRequest;

  try {
    const data = await api.hierarchyUpdateNodeType(body);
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
| **itemId** | `string` |  | [Defaults to `undefined`] |
| **refNodeTypeUpdate** | [RefNodeTypeUpdate](RefNodeTypeUpdate.md) |  | |

### Return type

[**RefNodeType**](RefNodeType.md)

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


## hierarchyUpdateParameter

> Parameter hierarchyUpdateParameter(itemId, parameterUpdate)

Update Parameter

### Example

```ts
import {
  Configuration,
  HierarchyApi,
} from '';
import type { HierarchyUpdateParameterRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure OAuth2 access token for authorization: OAuth2PasswordBearer password
    accessToken: "YOUR ACCESS TOKEN",
  });
  const api = new HierarchyApi(config);

  const body = {
    // string
    itemId: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
    // ParameterUpdate
    parameterUpdate: ...,
  } satisfies HierarchyUpdateParameterRequest;

  try {
    const data = await api.hierarchyUpdateParameter(body);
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
| **itemId** | `string` |  | [Defaults to `undefined`] |
| **parameterUpdate** | [ParameterUpdate](ParameterUpdate.md) |  | |

### Return type

[**Parameter**](Parameter.md)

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


## hierarchyUpdateRule

> RuleDefinition hierarchyUpdateRule(itemId, ruleDefinitionUpdate)

Update Rule

### Example

```ts
import {
  Configuration,
  HierarchyApi,
} from '';
import type { HierarchyUpdateRuleRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure OAuth2 access token for authorization: OAuth2PasswordBearer password
    accessToken: "YOUR ACCESS TOKEN",
  });
  const api = new HierarchyApi(config);

  const body = {
    // string
    itemId: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
    // RuleDefinitionUpdate
    ruleDefinitionUpdate: ...,
  } satisfies HierarchyUpdateRuleRequest;

  try {
    const data = await api.hierarchyUpdateRule(body);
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
| **itemId** | `string` |  | [Defaults to `undefined`] |
| **ruleDefinitionUpdate** | [RuleDefinitionUpdate](RuleDefinitionUpdate.md) |  | |

### Return type

[**RuleDefinition**](RuleDefinition.md)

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


## hierarchyUpdateTag

> Tag hierarchyUpdateTag(itemId, tagUpdate)

Update Tag

### Example

```ts
import {
  Configuration,
  HierarchyApi,
} from '';
import type { HierarchyUpdateTagRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure OAuth2 access token for authorization: OAuth2PasswordBearer password
    accessToken: "YOUR ACCESS TOKEN",
  });
  const api = new HierarchyApi(config);

  const body = {
    // string
    itemId: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
    // TagUpdate
    tagUpdate: ...,
  } satisfies HierarchyUpdateTagRequest;

  try {
    const data = await api.hierarchyUpdateTag(body);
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
| **itemId** | `string` |  | [Defaults to `undefined`] |
| **tagUpdate** | [TagUpdate](TagUpdate.md) |  | |

### Return type

[**Tag**](Tag.md)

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


## hierarchyUpdateTemplate

> NodeTemplate hierarchyUpdateTemplate(itemId, nodeTemplateUpdate)

Update Template

### Example

```ts
import {
  Configuration,
  HierarchyApi,
} from '';
import type { HierarchyUpdateTemplateRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure OAuth2 access token for authorization: OAuth2PasswordBearer password
    accessToken: "YOUR ACCESS TOKEN",
  });
  const api = new HierarchyApi(config);

  const body = {
    // string
    itemId: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
    // NodeTemplateUpdate
    nodeTemplateUpdate: ...,
  } satisfies HierarchyUpdateTemplateRequest;

  try {
    const data = await api.hierarchyUpdateTemplate(body);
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
| **itemId** | `string` |  | [Defaults to `undefined`] |
| **nodeTemplateUpdate** | [NodeTemplateUpdate](NodeTemplateUpdate.md) |  | |

### Return type

[**NodeTemplate**](NodeTemplate.md)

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


## hierarchyUpdateUniqueNameScope

> RefUniqueNameScope hierarchyUpdateUniqueNameScope(itemId, refUniqueNameScopeUpdate)

Update Unique Name Scope

### Example

```ts
import {
  Configuration,
  HierarchyApi,
} from '';
import type { HierarchyUpdateUniqueNameScopeRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure OAuth2 access token for authorization: OAuth2PasswordBearer password
    accessToken: "YOUR ACCESS TOKEN",
  });
  const api = new HierarchyApi(config);

  const body = {
    // string
    itemId: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
    // RefUniqueNameScopeUpdate
    refUniqueNameScopeUpdate: ...,
  } satisfies HierarchyUpdateUniqueNameScopeRequest;

  try {
    const data = await api.hierarchyUpdateUniqueNameScope(body);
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
| **itemId** | `string` |  | [Defaults to `undefined`] |
| **refUniqueNameScopeUpdate** | [RefUniqueNameScopeUpdate](RefUniqueNameScopeUpdate.md) |  | |

### Return type

[**RefUniqueNameScope**](RefUniqueNameScope.md)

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

