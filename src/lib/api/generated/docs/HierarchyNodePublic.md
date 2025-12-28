
# HierarchyNodePublic


## Properties

Name | Type
------------ | -------------
`name` | string
`templateId` | string
`parentId` | string
`resolvedProperties` | { [key: string]: any; }
`id` | string
`createdAt` | Date
`iconUri` | string
`path` | string
`pathIds` | Array&lt;string&gt;
`templateName` | string
`childCount` | number
`oeeCandidate` | boolean

## Example

```typescript
import type { HierarchyNodePublic } from ''

// TODO: Update the object below with actual values
const example = {
  "name": null,
  "templateId": null,
  "parentId": null,
  "resolvedProperties": null,
  "id": null,
  "createdAt": null,
  "iconUri": null,
  "path": null,
  "pathIds": null,
  "templateName": null,
  "childCount": null,
  "oeeCandidate": null,
} satisfies HierarchyNodePublic

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as HierarchyNodePublic
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


