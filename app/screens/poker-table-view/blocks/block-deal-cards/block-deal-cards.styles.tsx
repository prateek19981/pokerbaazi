import { StyleSheet, ViewStyle } from 'react-native'
import { Device } from '@utils'
import { colors } from '@theme'

export const cardWidth = 34 * Device.tableScale
export const cardHeight = 50 * Device.tableScale

export const styles = StyleSheet.create({

  Container: {
    position: 'absolute',
    left: Device.tableWidth / 2 - cardWidth / 2 - 2,
    top: Device.tableHeight / 2 - cardHeight / 2 - 2,
    zIndex: 5,
    shadowColor: colors.palette.shadowColor,
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.22,
    shadowRadius: 2.22,
    elevation: 3,
  } as ViewStyle,

  Highlight: {
    marginLeft: -2 * Device.tableScale,
    marginTop: -2 * Device.tableScale,
    height: cardHeight + 4 * Device.tableScale,
    width: cardWidth + 4 * Device.tableScale,
    backgroundColor: colors.palette.blue01,
    borderRadius: 7 * Device.tableScale,
  },

  Card: {
    height: cardHeight,
    width: cardWidth,
    aspectRatio: cardWidth / cardHeight,
    borderWidth: 1.5 * Device.tableScale,
    elevation: 24,
  } as ViewStyle,

})
