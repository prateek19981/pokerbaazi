import { Buffer } from 'buffer'
import { Sentry } from '@services'
import { Device } from '@utils'

export const camelize = (str) => {
  return str.toLowerCase().replace(/[^a-zA-Z0-9]+(.)/g, (m, chr) => chr.toUpperCase())
}
export const getDeepClone = (collectionObj) => {
  if (collectionObj && Object.keys(collectionObj).length) {
    const keys = Object.keys(collectionObj)
    const filterObject = {}
    if (keys.length) {
      for (let i = 0; i < keys.length; i++) {
        filterObject[camelize(keys[i])] = typeof (collectionObj[keys[i]]) === 'object' && !Array.isArray(collectionObj[keys[i]])
          ? getDeepClone(collectionObj[keys[i]])
          : Array.isArray(collectionObj[keys[i]]) && collectionObj[keys[i]].length
            ? collectionObj[keys[i]].map(item => getDeepClone(item))
            : collectionObj[keys[i]]
      }
    }
    return filterObject
  }
  return collectionObj
}

export const stringifyArray = (arrText = []) => {
  const arr = [...arrText]
  const length = arr.length || 0
  if (arr.length > 1) {
    arr[length - 2] = arr[length - 2] + ' and ' + arr[length - 1]
    arr.pop()
  }
  return arr.join(', ')
}

export const parseJwt = (token) => {
  try {
    return JSON.parse(Buffer.from(token.split('.')[1], 'base64').toString())
  } catch (error) {
    Sentry.log('Token Parsing error', error)
  }
  return null
}

export const parseString = (value:any) => {
  return String(value ?? '')
}

export const convertValuesToString = (inputObj) => {
  const outputObj = {}
  if (inputObj) {
    Object.keys(inputObj).forEach(key => {
      outputObj[key] = String(inputObj[key])
    })
  }
  return outputObj
}

export const debounce = (func, delay = 100) => {
  let timeout
  return function(...args) {
    clearTimeout(timeout)
    timeout = setTimeout(() => {
      func(...args)
    }, delay)
  }
}

/*
* This method calculates the approximate height based upon given parameters
* Considering Font Styles are fixed and no of chars is already calculated
*
* */
export const getTextHeight = (text : string, charsPerLine: number, lineHeight: number) => {
  try {
    const sentences = text.split('\n')
    const lineCount = sentences.reduce((prev, current, index) => {
      const linesCount = Math.ceil((current.length) / charsPerLine)
      return prev + (linesCount || 1)
    }, 0)
    return lineCount * lineHeight
  } catch (error) {
    console.log('Error: Unable to calculate text height')
    return Device.screenHeight * 0.2
  }
}
