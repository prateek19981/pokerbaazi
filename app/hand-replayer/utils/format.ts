export const isNumber = (value: any) => {
  return /^-?[\d.]+(?:e-?\d+)?$/.test(value)
}

export const addCommasToNumber = (value: number) => {
  const [result, decimal] = value.toString().split('.')
  const decimalValue = decimal ? `.${decimal}` : ''
  const others = result.substring(0, result.length - 3)
  let lastThree = result.substring(result.length - 3)
  if (others !== '') lastThree = ',' + lastThree
  return others.replace(/\B(?=(\d{2})+(?!\d))/g, ',') + lastThree + decimalValue
}

export const addKLCToNumber = (value) => {
  let res
  const len = value.toString().length
  if (len === 4 || len === 5) {
    res = (Math.abs(Number(value)) / 1.0e3).toFixed(2)
    res = Math.round(res * 100) / 100 + 'K'
  } else if (len === 6 || len === 7) {
    res = (Math.abs(Number(value)) / 1.0e5).toFixed(2)
    res = Math.round(res * 100) / 100 + 'L'
  } else {
    res = (Math.abs(Number(value)) / 1.0e7).toFixed(2)
    res = Math.round(res * 100) / 100 + 'Cr'
  }
  if (res === '100K' || res === '100.00K') {
    res = '1L'
  } else if (res === '100L' || res === '100.00L') {
    res = '1Cr'
  }
  return res
}

export const convertNumberToCommasKLC = (value: number | string, forceComma = false, forceRound = false, allowTrailingZeros = true, forcePositive = false) => {
  try {
    if (!isNumber(value)) {
      return value
    } else {
      value = +value
    }

    const isNegative = value < 0

    if (isNegative) {
      value = value * -1
    }

    if (forceRound) value = Math.floor(value)

    let finalValue: number | string

    if (value % 1 === 0) {
      value = Math.round(value)
    }

    const roundedValue = Math.floor(value)
    const digitCount = roundedValue.toString().length

    if (digitCount <= 3) {
      finalValue = value % 1 === 0 ? value : allowTrailingZeros ? value.toFixed(2) : parseFloat(value.toFixed(2))
    } else if ([4, 5].includes(digitCount)) {
      finalValue = forceComma ? addCommasToNumber(roundedValue) : addKLCToNumber(roundedValue)
    } else {
      finalValue = addKLCToNumber(roundedValue)
    }

    if (forcePositive && isNegative) {
      return '0'
    }

    return (isNegative ? '-' : '') + finalValue
  } catch (e) {
    return value
  }
}

export const getFormattedBalance = (balance: number) => {
  return convertNumberToCommasKLC(balance, true, false, true, true)
}

const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

export const convertToLocalTimestamp = (timestamp) => {
  const _timestamp = new Date(timestamp)
  return new Date(_timestamp.getTime() + _timestamp.getTimezoneOffset() * 60000)
}

export const getDate = (timestamp, convertToLocal = false) => {
  let _timestamp = new Date(timestamp)
  if (convertToLocal) {
    _timestamp = convertToLocalTimestamp(timestamp)
  }
  return `${new Date(_timestamp).getDate()} ${monthNames[new Date(_timestamp).getMonth()]}`
}

export const getTime = (timestamp, convertToLocal = false) => {
  let _timestamp = new Date(timestamp)
  if (convertToLocal) {
    _timestamp = convertToLocalTimestamp(timestamp)
  }
  const hours = new Date(_timestamp).getHours()
  let minutes = String(new Date(_timestamp).getMinutes())
  if (minutes.length === 1) {
    minutes = `0${minutes}`
  }
  return `${hours}:${minutes}`
}

export const modifyCardsValue = (cards) => {
  const cardRanks = [null, '2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K', 'A']
  return cards.map((card) => {
    if (card === 'folded') return card
    const [suit, rank] = card.split('_')
    const suitValue = suit.substr(0, 1).toUpperCase()
    return `${cardRanks[+rank - 1]}${suitValue}`
  })
}
