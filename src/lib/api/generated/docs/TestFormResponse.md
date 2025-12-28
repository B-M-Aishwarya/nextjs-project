
# TestFormResponse


## Properties

Name | Type
------------ | -------------
`id` | number
`name` | string
`type` | string
`reason` | string
`createdAt` | Date
`categoryId` | number
`description` | string
`password` | string
`email` | string
`age` | number
`score` | number
`isActive` | boolean
`notifications` | boolean
`gender` | string
`birthDate` | Date
`meetingTime` | string
`eventStart` | Date
`favoriteColor` | string
`formattedDate` | Date
`price` | number
`categoryIdDisplay` | string

## Example

```typescript
import type { TestFormResponse } from ''

// TODO: Update the object below with actual values
const example = {
  "id": null,
  "name": null,
  "type": null,
  "reason": null,
  "createdAt": null,
  "categoryId": null,
  "description": null,
  "password": null,
  "email": null,
  "age": null,
  "score": null,
  "isActive": null,
  "notifications": null,
  "gender": null,
  "birthDate": null,
  "meetingTime": null,
  "eventStart": null,
  "favoriteColor": null,
  "formattedDate": null,
  "price": null,
  "categoryIdDisplay": null,
} satisfies TestFormResponse

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as TestFormResponse
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


