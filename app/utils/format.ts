export function formatCurrency(amount: number) {
  return String(amount).replace(/(\d)(?=(\d\d)+\d$)/g, '$1,')
}

export function formatDecimal(amount: number) {
  return String(amount).replace(/(\d)(?=(\d\d)+\d$)/g, '$1,')
}
