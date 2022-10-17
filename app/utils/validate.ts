import _ from 'lodash/'
const ValidateJS = require('validate.js')

// HACK(steve): Weird TypeScript situation because of strange typings.
const Validate: any = ValidateJS.default ? ValidateJS.default : ValidateJS

/**
 * Validates that 1 attribute doesn't appear in another attributes content.
 */
Validate.validators.excludes = function custom(value, options, key, attributes) {
  const list = attributes[options.attribute] || []
  if (value && _.includes(list, value)) {
    return options.message || `${value} is in the list`
  }
}

/**
 * Validates that another attribute isn't true.
 */
Validate.validators.tripped = function custom(value, options, key, attributes) {
  if (value && attributes[options.attribute] === true) {
    return options.message || `${options.attribute} is true`
  }
}

/**
 * Defines the rules for validating.
 *
 * See https://validatejs.org/#validators for examples.
 *
 */
export interface ValidationRules {
  [key: string]: ObjectType
}

/**
 * An object containing any errors found.
 */
export interface ValidationErrors {
  [key: string]: ObjectType
}

/**
 * Runs the given rules against the data object.
 *
 * @param rules The rules to apply.
 * @param data The object to validate.
 */
export const validate = (rules: ValidationRules, data: ObjectType): ValidationErrors => {
  if (typeof data !== 'object') return {} as ValidationErrors
  return Validate(data, rules, { fullMessages: false }) || {}
}
