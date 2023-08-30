export const toRound = (x, n) => {
  if (typeof x === 'number') {
    return +x.toFixed(n)
  }
  return null
}

export const toPosition = (number) => {
  const numberString = number.toString()
  const length = numberString.length

  if (length !== 2 || numberString[length - 2] !== '1') {
    if (numberString[length - 1] === '1') return numberString + 'st'
    if (numberString[length - 1] === '2') return numberString + 'nd'
    if (numberString[length - 1] === '3') return numberString + 'rd'
  }
  return numberString + 'th'
}

export const randomNumberGenerator = (min = 1, max = 3, decimalPlaces = 0) => {
  const randomValue = Math.random() * (max - min)
  return min + Number(randomValue.toFixed(decimalPlaces))
}

export const getPercent = (value: number, total: number, decimalPlaces?: number) => {
  if (total && value && total > 0 && value > 0) {
    const percentValue = (value / total) * 100
    if (decimalPlaces || decimalPlaces === 0) {
      return +percentValue.toFixed(decimalPlaces)
    } else {
      return percentValue
    }
  }
  return 0
}

export const countOccurrences = (arr, val) => arr.reduce((a, v) => (v === val ? a + 1 : a), 0)

export const getSuperScript = (value: number) => {
  const j = value % 10
  const k = value % 100
  if (j === 1 && k !== 11) {
    return 'st'
  }
  if (j === 2 && k !== 12) {
    return 'nd'
  }
  if (j === 3 && k !== 13) {
    return 'rd'
  }
  return 'th'
}
