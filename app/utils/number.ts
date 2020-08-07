export const toRound = (x, n) => {
  if (typeof x === 'number') {
    return x.toFixed(n)
  }
  return null
}
