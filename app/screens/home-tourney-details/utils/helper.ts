export const getTimeHeading = (status: number) => {
  if ([0, 1, 2].includes(status)) {
    return 'Starting in'
  } else if ([3, 8].includes(status)) {
    return 'Running since'
  } else if ([5].includes(status)) {
    return 'Finished since'
  } else if ([6].includes(status)) {
    return 'Cancelled'
  }
  return ''
}
