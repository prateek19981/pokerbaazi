export const getNumSelectedFilters = (options, form) => {
  if (options.length) {
    return options.map(({ key }) => form[key]).reduce((prev, c) => (prev as number) + (c ? 1 : 0), 0)
  }
  return 0
}
