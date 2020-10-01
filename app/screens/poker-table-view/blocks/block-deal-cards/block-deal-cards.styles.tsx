import { StyleSheet, ViewStyle } from 'react-native'
import { Device } from '@utils'
import { colors } from '@theme'

export const cardWidth = 34 * Device.tableScale
export const cardHeight = 50 * Device.tableScale

export const styles = StyleSheet.create({
  Container: {
    position: 'absolute',
    left: Device.tableWidth / 2 - cardWidth / 2 - 2,
    top: Device.tableHeight / 2 - cardHeight / 2,
    zIndex: 5,
  } as ViewStyle,
  Highlight: {
    marginLeft: -2,
    marginTop: -2,
    height: cardHeight + 4,
    width: cardWidth + 4,
    backgroundColor: colors.palette.blue01,
    borderRadius: 5,
  },
  Card: {
    height: cardHeight,
    width: cardWidth,
    aspectRatio: cardWidth / cardHeight,
    borderWidth: 1.5 * Device.tableScale
  } as ViewStyle,
})
