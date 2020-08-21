import { Dimensions, } from 'react-native'

export const TABLE_BASE = { height: 560, width: 370 }

const screenHeight = Math.floor(Dimensions.get('window').height)
const screenWidth = Math.round(Dimensions.get('window').width)

const TABLE_HEIGHT = TABLE_BASE.height + 50 + 50
const TABLE_WIDTH = 375
const tableRatio = TABLE_WIDTH / TABLE_HEIGHT

export const adjustTableSize = (screenWidth, screenHeight) => {
  const adjustedHeight = screenHeight
  const thisPhoneRatio = screenWidth / adjustedHeight
  if (thisPhoneRatio > tableRatio) {
    return {
      height: Math.round(adjustedHeight),
      width: Math.round(adjustedHeight * tableRatio),
      ratio: adjustedHeight / TABLE_HEIGHT,
    }
  }
  return {
    width: Math.round(screenWidth),
    height: Math.round(screenWidth / tableRatio),
    ratio: screenWidth / TABLE_WIDTH,
  }
}

export const tableDimensions = adjustTableSize(screenWidth, screenHeight)
