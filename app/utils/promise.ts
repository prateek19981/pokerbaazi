export const settleAllPromises = (promises: Promise<any>[]) => {
  return Promise.all(
    promises.map(promise => promise
      .then(value => value)
      .catch(() => null)
    )
  )
}
