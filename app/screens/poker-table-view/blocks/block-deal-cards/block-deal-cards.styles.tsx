import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { Device } from '@utils'
import { colors, fonts, cardAspectRatio } from '@theme'

export const cardWidth = 34 * Device.tableScale
export const cardHeight = (34 / cardAspectRatio) * Device.tableScale
export const percentageWidth = 38 * Device.tableScale

export const styles = StyleSheet.create({

  Container: {
    position: 'absolute',
    left: Device.tableWidth / 2 - cardWidth / 2,
    top: Device.tableHeight / 2 - cardHeight / 2,
    zIndex: 5,
  } as ViewStyle,

  Highlight: {
    marginLeft: -2 * Device.tableScale,
    marginTop: -2 * Device.tableScale,
    height: cardHeight + 4 * Device.tableScale,
    width: cardWidth + 4 * Device.tableScale,
    backgroundColor: colors.palette.orange20,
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
    borderWidth: 0 * Device.tableScale,
  } as ViewStyle,

  Shadow: {
    height: cardHeight,
    width: cardWidth,
    aspectRatio: cardWidth / cardHeight,
    backgroundColor: colors.palette.white,
    borderRadius: 5 * Device.tableScale,
    shadowColor: colors.palette.shadowColor,
    shadowOffset: {
      width: 0,
      height: 7,
    },
    shadowOpacity: 0.43,
    shadowRadius: 9.51,
    elevation: 15,
  } as ViewStyle,

  Input: {
    position: 'absolute',
    zIndex: 4,
    left: Device.tableWidth / 2 - cardWidth / 2 - percentageWidth / 2,
    top: Device.tableHeight / 2 + 6 * Device.tableScale,
    borderRadius: 2 * Device.tableScale,
    textAlign: 'center',
    fontSize: 10 * Device.tableScale,
    fontFamily: fonts.medium,
    color: colors.palette.whiteFF,
    backgroundColor: colors.palette.red121,
    height: 14 * Device.tableScale,
    width: percentageWidth,
    paddingTop: 0,
    paddingBottom: 0,
    includeFontPadding: false
  } as TextStyle

})
