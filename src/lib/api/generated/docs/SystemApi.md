# SystemApi

All URIs are relative to *http://localhost*

| Method | HTTP request | Description |
|------------- | ------------- | -------------|
| [**systemReadSystemSettings**](SystemApi.md#systemreadsystemsettings) | **GET** /api/v1/system/settings | Read System Settings |
| [**systemUpdateSystemSettings**](SystemApi.md#systemupdatesystemsettings) | **PATCH** /api/v1/system/settings | Update System Settings |



## systemReadSystemSettings

> SystemSettings systemReadSystemSettings()

Read System Settings

Get system settings.

### Example

```ts
import {
  Configuration,
  SystemApi,
} from '';
import type { SystemReadSystemSettingsRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure OAuth2 access token for authorization: OAuth2PasswordBearer password
    accessToken: "YOUR ACCESS TOKEN",
  });
  const api = new SystemApi(config);

  try {
    const data = await api.systemReadSystemSettings();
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

[**SystemSettings**](SystemSettings.md)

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


## systemUpdateSystemSettings

> SystemSettings systemUpdateSystemSettings(systemSettingsBase)

Update System Settings

Update system settings.

### Example

```ts
import {
  Configuration,
  SystemApi,
} from '';
import type { SystemUpdateSystemSettingsRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure OAuth2 access token for authorization: OAuth2PasswordBearer password
    accessToken: "YOUR ACCESS TOKEN",
  });
  const api = new SystemApi(config);

  const body = {
    // SystemSettingsBase
    systemSettingsBase: ...,
  } satisfies SystemUpdateSystemSettingsRequest;

  try {
    const data = await api.systemUpdateSystemSettings(body);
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
| **systemSettingsBase** | [SystemSettingsBase](SystemSettingsBase.md) |  | |

### Return type

[**SystemSettings**](SystemSettings.md)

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

