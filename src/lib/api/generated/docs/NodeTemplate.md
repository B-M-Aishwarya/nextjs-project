
# NodeTemplate


## Properties

Name | Type
------------ | -------------
`name` | string
`code` | string
`nodeTypeId` | string
`bindingStrategyId` | string
`isRootCapable` | boolean
`isContainer` | boolean
`isMovable` | boolean
`cardinalityLimit` | number
`aggregationRoleId` | string
`uniqueNameScopeId` | string
`oeeCandidate` | boolean
`contextPropagation` | boolean
`iconUri` | string
`variableDefinitions` | { [key: string]: any; }
`propertyInheritanceMap` | { [key: string]: any; }
`active` | boolean
`id` | string
`createdAt` | Date
`createdBy` | string

## Example

```typescript
import type { NodeTemplate } from ''

// TODO: Update the object below with actual values
const example = {
  "name": null,
  "code": null,
  "nodeTypeId": null,
  "bindingStrategyId": null,
  "isRootCapable": null,
  "isContainer": null,
  "isMovable": null,
  "cardinalityLimit": null,
  "aggregationRoleId": null,
  "uniqueNameScopeId": null,
  "oeeCandidate": null,
  "contextPropagation": null,
  "iconUri": null,
  "variableDefinitions": null,
  "propertyInheritanceMap": null,
  "active": null,
  "id": null,
  "createdAt": null,
  "createdBy": null,
} satisfies NodeTemplate

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as NodeTemplate
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


