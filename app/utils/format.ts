import { moderateScale } from 'react-native-size-matters'
import { toRound } from './number'

export const formatCurrency = (amount: number) => {
  return String(amount).replace(/(\d)(?=(\d\d)+\d$)/g, '$1,')
}

export const formatDecimal = (amount: number) => {
  return String(amount).replace(/(\d)(?=(\d\d)+\d$)/g, '$1,')
}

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

// NOTE: [AVNEET] -> Temporarily wrote new logic for converting numbers, if verified, remove below
// export const addCommasToNumber = (value: number) => {
//   return value.toString().replace(/\B(?<!\.\d*)(?=(\d{3})+(?!\d))/g, ",")
// }

const NumberRange = [
  { unit: 'Cr', limit: 10000000 },
  { unit: 'K', limit: 1000 },
  { unit: 'K', limit: 1000 }
]

export const addKLCToNumber = (value, afterDot = 0) => {

  let res = value
  const len = value.toString().length
  if (len === 4 || len === 5) {
    res = (Math.abs(Number(value)) / 1.0e3).toFixed(2)
    res = (Math.round(res * 100) / 100) + "K"
  } else if (len === 6 || len === 7) {
    res = (Math.abs(Number(value)) / 1.0e5).toFixed(2)
    res = (Math.round(res * 100) / 100) + "L"
  } else {
    res = (Math.abs(Number(value)) / 1.0e7).toFixed(2)
    res = (Math.round(res * 100) / 100) + "Cr"
  }
  if (res === "100K" || res === "100.00K") {
    res = "1L"
  } else if (res === "100L" || res === "100.00L") {
    res = "1Cr"
  }
  return res
}

// NOTE: [AVNEET] -> Temporarily wrote new logic for converting numbers, if verified, remove below
// export const addKLCToNumber = (value, afterDot = 0) => {
//
//   let res = value
//   const len = value.toString().length
//   if ([4, 5, 6].includes(len)) {
//     res = (Math.abs(Number(value)) / 1.0e3).toFixed(2)
//     res = (Math.round(res * 100) / 100) + "K"
//   } else {
//     res = (Math.abs(Number(value)) / 1.0e6).toFixed(2)
//     res = (Math.round(res * 100) / 100) + "M"
//   }
//   if (res === "100.00K") {
//     res = "100K"
//   } else if (res === "1000K" || res === "1000.00K" || res === "1.00M") {
//     res = "1M"
//   }
//   return res
// }

/**
 * isToDecimal should be true if wants decimal only if necessary
 * */
export const fixedToDecimal = (number, decimalPlaces, isToDecimal) => {
  number = Number(number)
  return isToDecimal ? (Math.floor(number) === number ? number.toFixed(0) : number.toFixed(decimalPlaces)) : number.toFixed(decimalPlaces)
}

// NOTE: [AVNEET] -> Temporarily wrote new logic for converting numbers, if verified, remove below

// export const convertNumberToCommasKLC = (value, forceKLC = false, forceComma = false, forceRound = false) => {
//   try {
//     let negativeFlag = false
//     if (value < 0) {
//       negativeFlag = true
//       value = value * -1
//     }
//     if (forceRound) value = Math.floor(value)
//     let finalValue = value
//     if (isNumber(value)) {
//       if (value % 1 === 0) value = Math.round(value)
//       const roundedValue = Math.floor(value)
//       const digitCount = roundedValue.toString().length
//       if (digitCount <= 2) finalValue = (value % 1 === 0) ? value : Number(value).toFixed(2)
//       else if (digitCount === 3) finalValue = roundedValue
//       // else if (digitCount === 4) finalValue = forceKLC ? addKLCToNumber(roundedValue) : addCommasToNumber(roundedValue)
//       else finalValue = forceComma ? addCommasToNumber(roundedValue) : addKLCToNumber(roundedValue)
//     }
//     if (negativeFlag) return "-" + finalValue
//     return finalValue
//   } catch (e) {
//     console.error('Exception in converting number to a readable format.', e)
//     console.error('Tried Number: ', value)
//     return value
//   }
// }

export const convertNumberToCommasKLC = (value: number, forceKLC = false, forceComma = false, forceRound = false) => {
  try {
    if (!isNumber(value)) {
      value !== null && console.error('Not a number. Tried value: ', value)
      return value
    }

    let negativeFlag = false
    if (value < 0) {
      negativeFlag = true
      value = value * -1
    }
    if (forceRound) value = Math.floor(value)
    let finalValue = value
    if (isNumber(value)) {
      if (value % 1 === 0) value = Math.round(value)
      const roundedValue = Math.floor(value)
      const digitCount = roundedValue.toString().length
      if (digitCount <= 2) finalValue = (value % 1 === 0) ? value : Number(value).toFixed(2)
      else if (digitCount === 3) finalValue = roundedValue
      else if ([4, 5].includes(digitCount)) finalValue = forceComma ? addCommasToNumber(roundedValue) : addKLCToNumber(roundedValue)
      else finalValue = addKLCToNumber(roundedValue)
    }
    if (negativeFlag) return "-" + finalValue
    return finalValue
  } catch (e) {
    console.error('Exception in converting number to a readable format.', e)
    console.error('Tried Number: ', value)
    return value
  }
}

const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun",
  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"
]

const NUMBER_OF_SESSION = 4

export const getLastFourSession = () => {
  const date = String(new Date().getFullYear())
  const x = date.split('')
  const currentCentury = x.slice(0, 2).join('')
  const currentYear = x.slice(2, x.length).join('')

  const sessions = []
  let y = 0
  Array(NUMBER_OF_SESSION).fill(0).map((e, index) => {
    sessions.push(`${Number(currentCentury)}${String((Number(currentYear) - y))}-${String((Number(currentYear) + 1) - y)}`)
    y += 1
  })
  return sessions
}

export const yearlyQuaters = [
  { from: 'April', to: 'June' },
  { from: 'July', to: 'Sep' },
  { from: 'Oct', to: 'Dec' },
  { from: 'Jan', to: 'Mar' },
]

export const converToLocalTimestamp = (timestamp) => {
  const _timestamp = new Date(timestamp)
  return new Date(_timestamp.getTime() + _timestamp.getTimezoneOffset() * 60000) }

export const getDate = (timestamp, convertToLocal = false) => {
  let _timestamp = new Date(timestamp)
  if (convertToLocal) {
    _timestamp = converToLocalTimestamp(timestamp)

  }
  return `${new Date(_timestamp).getDate()} ${monthNames[new Date(_timestamp).getMonth()]}`
}

export const getTime = (timestamp, convertToLocal = false) => {
  let _timestamp = new Date(timestamp)
  if (convertToLocal) {
    _timestamp = converToLocalTimestamp(timestamp)
  }
  const hours = new Date(_timestamp).getHours()
  let minutes = String(new Date(_timestamp).getMinutes())
  if (minutes.length === 1) {
    minutes = `0${minutes}`
  }
  return `${hours}:${minutes}`
}

export const isSameDate = (a: Date, b: Date = new Date()) => {
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  )
}

export const normalizeText = (number, factor = 0.25) => moderateScale(number, factor)

/**
 *
 * @param params
 */
export const getQueryString = params => {
  let queryString = ''
  params.forEach(input => {
    const { key = '', value = '' } = input
    queryString += key + '=' + value + '&'
  })
  const newParam = queryString.slice(0, -1)
  return newParam
}

export const modifyCardsValue = (cards) => {
  const cardRanks = [null, '2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K', 'A']
  const modifiedCards = cards.map((card, index) => {
    const [suit, rank] = card.split('_')
    const suitValue = suit.substr(0, 1).toUpperCase()
    return `${cardRanks[+rank - 1]}${suitValue}`
  })
  return modifiedCards
}

/**
 * Check if given value is email
 * */
// eslint-disable-next-line no-control-regex
export const isEmail = (value: string) => !!value.match((/(?:[a-z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[a-z0-9!#$%&'*+/=?^_`{|}~-]+)*|"(?:[\x01-\x08\x0b\x0c\x0e-\x1f\x21\x23-\x5b\x5d-\x7f]|\\[\x01-\x09\x0b\x0c\x0e-\x7f])*")@(?:(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z0-9](?:[a-z0-9-]*[a-z0-9])?|\[(?:(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.){3}(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?|[a-z0-9-]*[a-z0-9]:(?:[\x01-\x08\x0b\x0c\x0e-\x1f\x21-\x5a\x53-\x7f]|\\[\x01-\x09\x0b\x0c\x0e-\x7f])+)])/))
