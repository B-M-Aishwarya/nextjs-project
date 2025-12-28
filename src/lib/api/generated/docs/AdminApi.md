# AdminApi

All URIs are relative to *http://localhost*

| Method | HTTP request | Description |
|------------- | ------------- | -------------|
| [**adminAssignPermissionsToRole**](AdminApi.md#adminassignpermissionstorole) | **POST** /api/v1/admin/roles/{role_id}/permissions | Assign Permissions To Role |
| [**adminAssignRolesToUser**](AdminApi.md#adminassignrolestouser) | **POST** /api/v1/admin/users/{user_id}/roles | Assign Roles To User |
| [**adminCreateItem**](AdminApi.md#admincreateitem) | **POST** /api/v1/admin/roles/ | Create Item |
| [**adminCreateItem_0**](AdminApi.md#admincreateitem_0) | **POST** /api/v1/admin/permissions/ | Create Item |
| [**adminDeleteItem**](AdminApi.md#admindeleteitem) | **DELETE** /api/v1/admin/roles/{item_id} | Delete Item |
| [**adminDeleteItem_0**](AdminApi.md#admindeleteitem_0) | **DELETE** /api/v1/admin/permissions/{item_id} | Delete Item |
| [**adminGetRoleDetails**](AdminApi.md#admingetroledetails) | **GET** /api/v1/admin/roles/{role_id}/details | Get Role Details |
| [**adminGetSchema**](AdminApi.md#admingetschema) | **GET** /api/v1/admin/roles/schema | Get Schema |
| [**adminGetSchema_0**](AdminApi.md#admingetschema_0) | **GET** /api/v1/admin/permissions/schema | Get Schema |
| [**adminReadItem**](AdminApi.md#adminreaditem) | **GET** /api/v1/admin/roles/{item_id} | Read Item |
| [**adminReadItem_0**](AdminApi.md#adminreaditem_0) | **GET** /api/v1/admin/permissions/{item_id} | Read Item |
| [**adminReadItems**](AdminApi.md#adminreaditems) | **GET** /api/v1/admin/roles/ | Read Items |
| [**adminReadItems_0**](AdminApi.md#adminreaditems_0) | **GET** /api/v1/admin/permissions/ | Read Items |
| [**adminSyncPermissions**](AdminApi.md#adminsyncpermissions) | **POST** /api/v1/admin/permissions/sync | Sync Permissions |
| [**adminUpdateItem**](AdminApi.md#adminupdateitem) | **PATCH** /api/v1/admin/roles/{item_id} | Update Item |
| [**adminUpdateItem_0**](AdminApi.md#adminupdateitem_0) | **PATCH** /api/v1/admin/permissions/{item_id} | Update Item |



## adminAssignPermissionsToRole

> Role adminAssignPermissionsToRole(roleId, requestBody)

Assign Permissions To Role

Assign permissions to a role.

### Example

```ts
import {
  Configuration,
  AdminApi,
} from '';
import type { AdminAssignPermissionsToRoleRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure OAuth2 access token for authorization: OAuth2PasswordBearer password
    accessToken: "YOUR ACCESS TOKEN",
  });
  const api = new AdminApi(config);

  const body = {
    // string
    roleId: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
    // Array<string>
    requestBody: ...,
  } satisfies AdminAssignPermissionsToRoleRequest;

  try {
    const data = await api.adminAssignPermissionsToRole(body);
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
| **roleId** | `string` |  | [Defaults to `undefined`] |
| **requestBody** | `Array<string>` |  | |

### Return type

[**Role**](Role.md)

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


## adminAssignRolesToUser

> Message adminAssignRolesToUser(userId, requestBody)

Assign Roles To User

Assign roles to a user.

### Example

```ts
import {
  Configuration,
  AdminApi,
} from '';
import type { AdminAssignRolesToUserRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure OAuth2 access token for authorization: OAuth2PasswordBearer password
    accessToken: "YOUR ACCESS TOKEN",
  });
  const api = new AdminApi(config);

  const body = {
    // string
    userId: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
    // Array<string>
    requestBody: ...,
  } satisfies AdminAssignRolesToUserRequest;

  try {
    const data = await api.adminAssignRolesToUser(body);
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
| **userId** | `string` |  | [Defaults to `undefined`] |
| **requestBody** | `Array<string>` |  | |

### Return type

[**Message**](Message.md)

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


## adminCreateItem

> Role adminCreateItem(role)

Create Item

### Example

```ts
import {
  Configuration,
  AdminApi,
} from '';
import type { AdminCreateItemRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure OAuth2 access token for authorization: OAuth2PasswordBearer password
    accessToken: "YOUR ACCESS TOKEN",
  });
  const api = new AdminApi(config);

  const body = {
    // Role
    role: ...,
  } satisfies AdminCreateItemRequest;

  try {
    const data = await api.adminCreateItem(body);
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
| **role** | [Role](Role.md) |  | |

### Return type

[**Role**](Role.md)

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


## adminCreateItem_0

> Permission adminCreateItem_0(permission)

Create Item

### Example

```ts
import {
  Configuration,
  AdminApi,
} from '';
import type { AdminCreateItem0Request } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure OAuth2 access token for authorization: OAuth2PasswordBearer password
    accessToken: "YOUR ACCESS TOKEN",
  });
  const api = new AdminApi(config);

  const body = {
    // Permission
    permission: ...,
  } satisfies AdminCreateItem0Request;

  try {
    const data = await api.adminCreateItem_0(body);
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
| **permission** | [Permission](Permission.md) |  | |

### Return type

[**Permission**](Permission.md)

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


## adminDeleteItem

> any adminDeleteItem(itemId)

Delete Item

### Example

```ts
import {
  Configuration,
  AdminApi,
} from '';
import type { AdminDeleteItemRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure OAuth2 access token for authorization: OAuth2PasswordBearer password
    accessToken: "YOUR ACCESS TOKEN",
  });
  const api = new AdminApi(config);

  const body = {
    // ItemId
    itemId: ...,
  } satisfies AdminDeleteItemRequest;

  try {
    const data = await api.adminDeleteItem(body);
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


## adminDeleteItem_0

> any adminDeleteItem_0(itemId)

Delete Item

### Example

```ts
import {
  Configuration,
  AdminApi,
} from '';
import type { AdminDeleteItem0Request } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure OAuth2 access token for authorization: OAuth2PasswordBearer password
    accessToken: "YOUR ACCESS TOKEN",
  });
  const api = new AdminApi(config);

  const body = {
    // ItemId
    itemId: ...,
  } satisfies AdminDeleteItem0Request;

  try {
    const data = await api.adminDeleteItem_0(body);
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


## adminGetRoleDetails

> RoleRead adminGetRoleDetails(roleId)

Get Role Details

Get role details with permissions.

### Example

```ts
import {
  Configuration,
  AdminApi,
} from '';
import type { AdminGetRoleDetailsRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure OAuth2 access token for authorization: OAuth2PasswordBearer password
    accessToken: "YOUR ACCESS TOKEN",
  });
  const api = new AdminApi(config);

  const body = {
    // string
    roleId: 38400000-8cf0-11bd-b23e-10b96e4ef00d,
  } satisfies AdminGetRoleDetailsRequest;

  try {
    const data = await api.adminGetRoleDetails(body);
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
| **roleId** | `string` |  | [Defaults to `undefined`] |

### Return type

[**RoleRead**](RoleRead.md)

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


## adminGetSchema

> any adminGetSchema()

Get Schema

### Example

```ts
import {
  Configuration,
  AdminApi,
} from '';
import type { AdminGetSchemaRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure OAuth2 access token for authorization: OAuth2PasswordBearer password
    accessToken: "YOUR ACCESS TOKEN",
  });
  const api = new AdminApi(config);

  try {
    const data = await api.adminGetSchema();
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


## adminGetSchema_0

> any adminGetSchema_0()

Get Schema

### Example

```ts
import {
  Configuration,
  AdminApi,
} from '';
import type { AdminGetSchema0Request } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure OAuth2 access token for authorization: OAuth2PasswordBearer password
    accessToken: "YOUR ACCESS TOKEN",
  });
  const api = new AdminApi(config);

  try {
    const data = await api.adminGetSchema_0();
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


## adminReadItem

> Role adminReadItem(itemId)

Read Item

### Example

```ts
import {
  Configuration,
  AdminApi,
} from '';
import type { AdminReadItemRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure OAuth2 access token for authorization: OAuth2PasswordBearer password
    accessToken: "YOUR ACCESS TOKEN",
  });
  const api = new AdminApi(config);

  const body = {
    // ItemId
    itemId: ...,
  } satisfies AdminReadItemRequest;

  try {
    const data = await api.adminReadItem(body);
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

[**Role**](Role.md)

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


## adminReadItem_0

> Permission adminReadItem_0(itemId)

Read Item

### Example

```ts
import {
  Configuration,
  AdminApi,
} from '';
import type { AdminReadItem0Request } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure OAuth2 access token for authorization: OAuth2PasswordBearer password
    accessToken: "YOUR ACCESS TOKEN",
  });
  const api = new AdminApi(config);

  const body = {
    // ItemId
    itemId: ...,
  } satisfies AdminReadItem0Request;

  try {
    const data = await api.adminReadItem_0(body);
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

[**Permission**](Permission.md)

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


## adminReadItems

> PaginatedRoleResponse adminReadItems(page, size, search, sort)

Read Items

### Example

```ts
import {
  Configuration,
  AdminApi,
} from '';
import type { AdminReadItemsRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure OAuth2 access token for authorization: OAuth2PasswordBearer password
    accessToken: "YOUR ACCESS TOKEN",
  });
  const api = new AdminApi(config);

  const body = {
    // number | Page number (optional)
    page: 56,
    // number | Items per page (optional)
    size: 56,
    // string | Global search term (optional)
    search: search_example,
    // string | Comma-separated sort fields (e.g. name,-age) (optional)
    sort: sort_example,
  } satisfies AdminReadItemsRequest;

  try {
    const data = await api.adminReadItems(body);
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

[**PaginatedRoleResponse**](PaginatedRoleResponse.md)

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


## adminReadItems_0

> PaginatedPermissionResponse adminReadItems_0(page, size, search, sort)

Read Items

### Example

```ts
import {
  Configuration,
  AdminApi,
} from '';
import type { AdminReadItems0Request } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure OAuth2 access token for authorization: OAuth2PasswordBearer password
    accessToken: "YOUR ACCESS TOKEN",
  });
  const api = new AdminApi(config);

  const body = {
    // number | Page number (optional)
    page: 56,
    // number | Items per page (optional)
    size: 56,
    // string | Global search term (optional)
    search: search_example,
    // string | Comma-separated sort fields (e.g. name,-age) (optional)
    sort: sort_example,
  } satisfies AdminReadItems0Request;

  try {
    const data = await api.adminReadItems_0(body);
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

[**PaginatedPermissionResponse**](PaginatedPermissionResponse.md)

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


## adminSyncPermissions

> Message adminSyncPermissions(permissionCreate, clean)

Sync Permissions

Sync permissions (create if missing).

### Example

```ts
import {
  Configuration,
  AdminApi,
} from '';
import type { AdminSyncPermissionsRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure OAuth2 access token for authorization: OAuth2PasswordBearer password
    accessToken: "YOUR ACCESS TOKEN",
  });
  const api = new AdminApi(config);

  const body = {
    // Array<PermissionCreate>
    permissionCreate: ...,
    // boolean (optional)
    clean: true,
  } satisfies AdminSyncPermissionsRequest;

  try {
    const data = await api.adminSyncPermissions(body);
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
| **permissionCreate** | `Array<PermissionCreate>` |  | |
| **clean** | `boolean` |  | [Optional] [Defaults to `false`] |

### Return type

[**Message**](Message.md)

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


## adminUpdateItem

> Role adminUpdateItem(itemId, role)

Update Item

### Example

```ts
import {
  Configuration,
  AdminApi,
} from '';
import type { AdminUpdateItemRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure OAuth2 access token for authorization: OAuth2PasswordBearer password
    accessToken: "YOUR ACCESS TOKEN",
  });
  const api = new AdminApi(config);

  const body = {
    // ItemId
    itemId: ...,
    // Role
    role: ...,
  } satisfies AdminUpdateItemRequest;

  try {
    const data = await api.adminUpdateItem(body);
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
| **role** | [Role](Role.md) |  | |

### Return type

[**Role**](Role.md)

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


## adminUpdateItem_0

> Permission adminUpdateItem_0(itemId, permission)

Update Item

### Example

```ts
import {
  Configuration,
  AdminApi,
} from '';
import type { AdminUpdateItem0Request } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure OAuth2 access token for authorization: OAuth2PasswordBearer password
    accessToken: "YOUR ACCESS TOKEN",
  });
  const api = new AdminApi(config);

  const body = {
    // ItemId
    itemId: ...,
    // Permission
    permission: ...,
  } satisfies AdminUpdateItem0Request;

  try {
    const data = await api.adminUpdateItem_0(body);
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
| **permission** | [Permission](Permission.md) |  | |

### Return type

[**Permission**](Permission.md)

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

