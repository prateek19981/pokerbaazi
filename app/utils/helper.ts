import { Buffer } from 'buffer'
import { ErrorHandler } from '@services'
import { Device, convertNumberToCommasKLC, isNumber } from '@utils'
import { PLOTLINE_WIDGET_KEY_PREFIX, PLOTLINE_WIDGET_TYPE } from '@constants'

type TournamentPrizeItemType = {
  amount: string
  isPrizeTicket: number
  rank: string
  winPercent: number
}

type TournamentPrizeListType = Array<TournamentPrizeItemType>

export const camelize = (str: string) => {
  return str.toLowerCase().replace(/[^a-zA-Z0-9]+(.)/g, (_m, chr) => chr.toUpperCase())
}
export const getDeepClone = (collectionObj: { [key: string]: any }) => {
  if (collectionObj && Object.keys(collectionObj).length) {
    const keys = Object.keys(collectionObj)
    const filterObject = {}
    if (keys.length) {
      for (let i = 0; i < keys.length; i++) {
        filterObject[camelize(keys[i])] =
          typeof collectionObj[keys[i]] === 'object' && !Array.isArray(collectionObj[keys[i]])
            ? getDeepClone(collectionObj[keys[i]])
            : Array.isArray(collectionObj[keys[i]]) && collectionObj[keys[i]].length
              ? collectionObj[keys[i]].map((item: { [key: string]: any }) => getDeepClone(item))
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

export const parseJwt = (token: string) => {
  try {
    return JSON.parse(Buffer.from(token.split('.')[1], 'base64').toString())
  } catch (error) {
    ErrorHandler.log('Token Parsing error', error)
  }
  return null
}

export const parseString = (value: any) => {
  return String(value ?? '')
}

export const convertValuesToString = (inputObj: CommonDeviceParamsInterface) => {
  const outputObj = {}
  if (inputObj) {
    Object.keys(inputObj).forEach((key) => {
      outputObj[key] = String(inputObj[key])
    })
  }
  return outputObj
}

export const debounce = (func: FunctionType, delay = 100) => {
  let timeout: NodeJS.Timeout
  return function (...args: any) {
    clearTimeout(timeout)
    timeout = setTimeout(() => func(...args), delay)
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
    const lineCount = sentences.reduce((prev, current) => {
      const linesCount = Math.ceil((current.length) / charsPerLine)
      return prev + (linesCount || 1)
    }, 0)
    return lineCount * lineHeight
  } catch (error) {
    console.log('Error: Unable to calculate text height')
    return Device.screenHeight * 0.2
  }
}

/*
  This method takes the tournament Prize List array and clubs the user ranks by Prize Amount
 */

export const groupByAmountRankClubbing = (tourneyPrizeList : TournamentPrizeListType) => {
  const mergedPrizes: TournamentPrizeListType = []
  if (!tourneyPrizeList.length) {
    return mergedPrizes
  }
  let currentPrize = { ...tourneyPrizeList[0] }
  for (let i = 1; i < tourneyPrizeList.length; i++) {
    const prize = { ...tourneyPrizeList[i] }
    if (prize.amount === currentPrize.amount) {
      currentPrize.rank += `-${prize.rank}`
    } else {
      mergedPrizes.push(currentPrize)
      currentPrize = prize
    }
  }
  mergedPrizes.push(currentPrize)
  mergedPrizes.forEach(item => {
    const ranks = item?.rank?.split('-')
    if (ranks.length > 1) {
      item.rank = `${ranks[0]}-${ranks[ranks.length - 1]}`
    }
  })
  return mergedPrizes
}

/**
 * This method takes the lobby listing and plotline widget indexes and inserts the widgets on the given indexes
 */

export const insertPlotlineWidgets = (list: any, indexes: Array<number>, listType: string, itemType = PLOTLINE_WIDGET_TYPE) => {
  indexes.forEach((item, index) => {
    list.splice(item, 0, { itemType, testID: `${PLOTLINE_WIDGET_KEY_PREFIX[listType]}_${index + 1}` })
  })
  return list
}

/**
 * This method takes the sting parameters and returns testId
 */
export const getTestId = (...args:string[]) => {
  return args.filter(item => item).join('_').toUpperCase().replace(/[^a-zA-Z0-9_]/g, '')
}

/**
 * this function takes klc utils function output and inserts space between number and klc.
 */
export const addSpaceInNumberAndKLC = (
  value: number | string,
  forceKLC = false,
  forceComma = false,
  forceRound = false,
  allowTrailingZeros = true) => {
  try {
    const klcNumber = convertNumberToCommasKLC(value, forceKLC, forceComma, forceRound, allowTrailingZeros)

    let spacedNumber = ""
    if (typeof klcNumber === "string") {
      spacedNumber = klcNumber
      if (klcNumber.includes('K')) { spacedNumber = klcNumber.replace('K', ' K') }
      if (klcNumber.includes('L')) { spacedNumber = klcNumber.replace('L', ' L') }
      if (klcNumber.includes('C')) { spacedNumber = klcNumber.replace('C', ' C') }
      return spacedNumber
    } else {
      return klcNumber
    }
  } catch (e) {
    return value
  }
}
