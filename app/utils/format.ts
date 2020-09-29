import { moderateScale } from 'react-native-size-matters'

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
  const result = value.toString()
  const others = result.substring(0, result.length - 3)
  let lastThree = result.substring(result.length - 3)
  if (others !== '') lastThree = ',' + lastThree
  return others.replace(/\B(?=(\d{2})+(?!\d))/g, ',') + lastThree
}

export const addKLCToNumber = (value: number) => {
  let result = value.toString()
  const len = value.toString().length
  if (len === 4 || len === 5) result = Math.round((Math.abs(Number(value)) / 1.0e3) * 100) / 100 + 'K'
  else if (len === 6 || len === 7) result = Math.round((Math.abs(Number(value)) / 1.0e5) * 100) / 100 + 'L'
  // else result = Math.round((Math.abs(Number(value)) / 1.0e7) * 100) / 100 + 'Cr'
  if (result === '100K') result = '1L'
  else if (result === '100L') result = '1Cr'
  return result
}

export const convertNumberToCommasKLC = (value, forceKLC = false, forceComma = false, forceRound = false) => {
  try {
    if (forceRound) value = Math.floor(value)
    let finalValue = value
    if (isNumber(value)) {
      if (value % 1 === 0) value = Math.round(value)
      const roundedValue = Math.floor(value)
      const digitCount = roundedValue.toString().length
      if (digitCount <= 2) finalValue = (value % 1 === 0) ? value : Number(value).toFixed(2)
      else if (digitCount === 3) finalValue = roundedValue
      else if (digitCount === 4) finalValue = forceKLC ? addKLCToNumber(roundedValue) : addCommasToNumber(roundedValue)
      else finalValue = forceComma ? addCommasToNumber(roundedValue) : addKLCToNumber(roundedValue)
    }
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

export const getDate = (timestamp) => {
  return `${new Date(timestamp).getDate()} ${monthNames[new Date(timestamp).getMonth()]}`
}

export const getTime = (timestamp) => {
  const hours = new Date(timestamp).getHours()
  let minutes = String(new Date(timestamp).getMinutes())
  if (minutes.length === 1) {
    minutes = `0${minutes}`
  }
  return `${hours}:${minutes}`
}

export const normalizeText = (number, factor = 0.25) => moderateScale(number, factor)
