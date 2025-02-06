import { Device } from '@baazi-games/rn-utils-device'
import { colors, colors as defaultColors } from '@theme'
import { StyleSheet, ViewStyle } from 'react-native'

export const SEATS_PROGRESS_SIZE = 20
export const SEATS_PROGRESS_WIDTH = 3

const greenColor = colors.palette.green5A
const orangeColor = colors.palette.orangeC3E
const redColor = colors.palette.red4C

export const getProgressColor = (currentPlayersCount: number, maxPlayersCount: number): string => {
  switch (maxPlayersCount) {
    case 2:
      switch (currentPlayersCount) {
        case 1:
          return orangeColor
        case 2:
          return redColor
      }
      break
    case 3:
      switch (currentPlayersCount) {
        case 1:
          return greenColor
        case 2:
          return orangeColor
        case 3:
          return redColor
      }
      break
    case 4:
      switch (currentPlayersCount) {
        case 1:
          return greenColor
        case 2:
          return greenColor
        case 3:
          return orangeColor
        case 4:
          return redColor
      }
      break
    case 5:
      switch (currentPlayersCount) {
        case 1:
          return greenColor
        case 2:
          return greenColor
        case 3:
          return orangeColor
        case 4:
          return orangeColor
        case 5:
          return redColor
      }
      break
    case 6:
      switch (currentPlayersCount) {
        case 1:
          return greenColor
        case 2:
          return greenColor
        case 3:
          return greenColor
        case 4:
          return orangeColor
        case 5:
          return orangeColor
        case 6:
          return redColor
      }
      break
    default:
      return defaultColors.palette.transparent
  }
  return defaultColors.palette.transparent
}

export const styles = StyleSheet.create({
  SeatsProgressContainer: {
    marginTop: Device.isAndroid ? 3 : 0.5,
    height: SEATS_PROGRESS_SIZE,
    width: SEATS_PROGRESS_SIZE,
    marginRight: 6
  } as ViewStyle
})
