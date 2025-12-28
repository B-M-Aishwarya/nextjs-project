
# UserPublic


## Properties

Name | Type
------------ | -------------
`email` | string
`isActive` | boolean
`isSuperuser` | boolean
`fullName` | string
`id` | string
`settings` | [UserSettings](UserSettings.md)
`roles` | [Array&lt;Role&gt;](Role.md)
`permissions` | Array&lt;string&gt;

## Example

```typescript
import type { UserPublic } from ''

// TODO: Update the object below with actual values
const example = {
  "email": null,
  "isActive": null,
  "isSuperuser": null,
  "fullName": null,
  "id": null,
  "settings": null,
  "roles": null,
  "permissions": null,
} satisfies UserPublic

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as UserPublic
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


