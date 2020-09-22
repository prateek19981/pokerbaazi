import { StyleSheet, ViewStyle } from 'react-native'
import { Device } from '@utils'
import { colors } from '@theme'

export const cardHeight = 45 * Device.tableScale
export const cardWidth = 35 * Device.tableScale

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
    height: 44 * Device.tableScale,
    width: 34 * Device.tableScale,
    backgroundColor: colors.palette.blue01,
    borderRadius: 5,
  },
  Card: {
    height: cardHeight,
    width: cardWidth,

  } as ViewStyle,
})
