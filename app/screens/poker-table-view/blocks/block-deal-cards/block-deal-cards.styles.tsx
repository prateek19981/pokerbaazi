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
  } as ViewStyle,

  Highlight: {
    marginLeft: -2 * Device.tableScale,
    marginTop: -2 * Device.tableScale,
    height: cardHeight + 4 * Device.tableScale,
    width: cardWidth + 4 * Device.tableScale,
    backgroundColor: colors.palette.blue01,
    borderRadius: 7 * Device.tableScale,
  },

  Dim: {
    height: cardHeight,
    width: cardWidth,
    borderRadius: 5 * Device.tableScale,
    backgroundColor: colors.palette.black00,
  } as ViewStyle,

  Card: {
    height: cardHeight,
    width: cardWidth,
    aspectRatio: cardWidth / cardHeight,
    borderWidth: 1.5 * Device.tableScale,
  } as ViewStyle,

  Shadow: {
    height: cardHeight,
    width: cardWidth,
    aspectRatio: cardWidth / cardHeight,
    backgroundColor: colors.palette.white,
    borderRadius: 5 * Device.tableScale,
    elevation: 5,
    shadowColor: colors.palette.shadowColor,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  } as ViewStyle,

})
