# UtilsApi

All URIs are relative to *http://localhost*

| Method | HTTP request | Description |
|------------- | ------------- | -------------|
| [**utilsHealthCheck**](UtilsApi.md#utilshealthcheck) | **GET** /api/v1/utils/health-check/ | Health Check |
| [**utilsTestEmail**](UtilsApi.md#utilstestemail) | **POST** /api/v1/utils/test-email/ | Test Email |



## utilsHealthCheck

> boolean utilsHealthCheck()

Health Check

### Example

```ts
import {
  Configuration,
  UtilsApi,
} from '';
import type { UtilsHealthCheckRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const api = new UtilsApi();

  try {
    const data = await api.utilsHealthCheck();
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

**boolean**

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


## utilsTestEmail

> Message utilsTestEmail(emailTo)

Test Email

Test emails.

### Example

```ts
import {
  Configuration,
  UtilsApi,
} from '';
import type { UtilsTestEmailRequest } from '';

async function example() {
  console.log("🚀 Testing  SDK...");
  const config = new Configuration({ 
    // To configure OAuth2 access token for authorization: OAuth2PasswordBearer password
    accessToken: "YOUR ACCESS TOKEN",
  });
  const api = new UtilsApi(config);

  const body = {
    // string
    emailTo: emailTo_example,
  } satisfies UtilsTestEmailRequest;

  try {
    const data = await api.utilsTestEmail(body);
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
| **emailTo** | `string` |  | [Defaults to `undefined`] |

### Return type

[**Message**](Message.md)

### Authorization

[OAuth2PasswordBearer password](../README.md#OAuth2PasswordBearer-password)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **201** | Successful Response |  -  |
| **422** | Validation Error |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)

