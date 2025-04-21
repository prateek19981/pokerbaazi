type PlainObject = Record<string, any>

export const isPlainObject = (value: unknown): boolean => typeof value === 'object' && value !== null && !Array.isArray(value)

/**
 * Deeply merges two plain objects.
 * Values from `override` will overwrite values from `base`.
 */
export const deepMergeObjects = <Base extends PlainObject, Override extends PlainObject>(
  base: Base = {} as Base,
  override: Override = {} as Override
): Base & Override => {
  const merged = { ...base } as any

  for (const key in override) {
    if (!Object.prototype.hasOwnProperty.call(override, key)) continue

    const overrideValue = override[key]
    const baseValue = base[key]

    if (isPlainObject(baseValue) && isPlainObject(overrideValue)) {
      merged[key] = deepMergeObjects(baseValue, overrideValue)
    } else {
      merged[key] = overrideValue
    }
  }

  return merged
}
