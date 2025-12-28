
# EntityDefinition

Represents a user-defined \'Model\' (e.g., \'Machine\', \'Ticket\').

## Properties

Name | Type
------------ | -------------
`id` | string
`orgId` | string
`name` | string
`description` | string
`version` | number
`isActive` | boolean
`createdBy` | string
`createdAt` | Date
`updatedAt` | Date

## Example

```typescript
import type { EntityDefinition } from ''

// TODO: Update the object below with actual values
const example = {
  "id": null,
  "orgId": null,
  "name": null,
  "description": null,
  "version": null,
  "isActive": null,
  "createdBy": null,
  "createdAt": null,
  "updatedAt": null,
} satisfies EntityDefinition

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as EntityDefinition
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


