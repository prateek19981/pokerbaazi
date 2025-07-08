import { Buffer } from 'buffer'
import { Logger } from '@services'
import { PLOTLINE_WIDGET_KEY_PREFIX, PLOTLINE_WIDGET_TYPE } from '@constants'

export const camelize = (str: string): string => str.toLowerCase().replace(/[^a-zA-Z0-9]+(.)/g, (_m, chr) => chr.toUpperCase())

export const getDeepClone = (collectionObj: object): object => {
  if (collectionObj && Object.keys(collectionObj).length) {
    const keys = Object.keys(collectionObj)
    const filterObject = {}
    if (keys.length) {
      for (const key of keys) {
        filterObject[camelize(key)] =
          typeof collectionObj[key] === 'object' && !Array.isArray(collectionObj[key])
            ? getDeepClone(collectionObj[key])
            : Array.isArray(collectionObj[key]) && collectionObj[key].length
              ? collectionObj[key].map((item: { [key: string]: object }) => getDeepClone(item))
              : collectionObj[key]
      }
    }
    return filterObject
  }
  return collectionObj
}

export const parseJwt = (token: string): AnyTypeOptional => {
  try {
    return JSON.parse(Buffer.from(token.split('.')[1], 'base64').toString())
  } catch (error) {
    Logger.error('Token Parsing error', error)
  }
  return null
}

export const parseString = (value: string | number | boolean): string => String(value ?? '')

export const convertValuesToString = (inputObj: ObjectType): ObjectTypeString => {
  const outputObj: ObjectTypeString = {}
  if (inputObj) {
    Object.keys(inputObj).forEach((key) => {
      outputObj[key] = String(inputObj[key])
    })
  }
  return outputObj
}

export const throttle = (mainFunction: FunctionType, delay = 100) => {
  let timer: ReturnType<typeof setTimeout> | null = null

  const throttled = (...args: any[]) => {
    if (!timer) {
      mainFunction(...args) // async or sync
      timer = setTimeout(() => {
        timer = null
      }, delay)
    }
  }

  throttled.cancel = (): void => {
    if (timer) {
      clearTimeout(timer)
      timer = null
    }
  }

  return throttled
}

export const debounce = (func: FunctionType, delay = 100) => {
  let timeout: Timeout
  return (...args: AnyType[]): void => {
    clearTimeout(timeout!)
    timeout = setTimeout(() => func(...args), delay)
  }
}

/**
 * This method takes the lobby listing and plotline widget indexes and inserts the widgets on the given indexes
 */

export const insertPlotlineWidgets = (list: AnyType[], indexes: Array<number>, listType: string, itemType = PLOTLINE_WIDGET_TYPE): AnyType[] => {
  indexes.forEach((item, index) => {
    list.splice(item, 0, { itemType, tourneyId: index, testID: `${PLOTLINE_WIDGET_KEY_PREFIX[listType]}_${index + 1}` })
  })
  return list
}

/**
 * This method takes the sting parameters and returns testId
 */
export const getTestId = (...args: string[]): string => args.filter(item => item).join('_').toUpperCase().replace(/[^a-zA-Z0-9_]/g, '')

/**
 * This method replace the number emojis are returns the cleaned string
 */
export const removeNumberEmojis = (text: string): string => text?.replace(/0️⃣|1️⃣|2️⃣|3️⃣|4️⃣|5️⃣|6️⃣|7️⃣|8️⃣|9️⃣|🔟/g, '')

export const ellipsizeString = (text: string, maxLength = 10, suffix = '...'): string => {
  if (text && text.length > maxLength) {
    return text.substring(0, maxLength) + suffix
  }
  return text
}

export const getArrayChunk = (inputArray: [], chunkSize = 2) => {
  const resultArray: [][] = []
  const result = inputArray.reduce((resultArray, item, index) => {
    const chunkIndex = Math.floor(index / chunkSize)
    if (!resultArray[chunkIndex]) {
      resultArray[chunkIndex] = []
    }
    resultArray[chunkIndex].push(item)
    return resultArray
  }, resultArray)
  return result
}
