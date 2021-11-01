import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { Device } from '@utils'
import { cardAspectRatio, colors, fonts } from '@theme'
import { Z_INDEX_BLOCKS } from '../../poker-table-view.config'

export const cardWidth = 34 * Device.tableScale
export const cardHeight = (34 / cardAspectRatio) * Device.tableScale
export const percentageWidth = 38 * Device.tableScale

export const styles = StyleSheet.create({

  Container: {
    position: 'absolute',
    left: Device.tableWidth / 2 - cardWidth / 2 + (20 * Device.tableScale),
    top: Device.tableHeight / 2 - cardHeight / 2,
    zIndex: Z_INDEX_BLOCKS.DEAL_CARDS,
  } as ViewStyle,

  Card: {
    height: cardHeight,
    width: cardWidth,
    aspectRatio: cardWidth / cardHeight,
    borderWidth: 0,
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
    justifyContent: 'center'
  } as ViewStyle,

  // For new flip animation
  CardContainerShadow: {
    height: cardHeight,
    width: cardWidth,
    aspectRatio: cardWidth / cardHeight,
    backgroundColor: colors.palette.transparent,
    borderRadius: 5 * Device.tableScale,
    shadowColor: colors.palette.shadowColor,
    shadowOffset: {
      width: 0,
      height: 7,
    },
    shadowOpacity: 0.43,
    shadowRadius: 9.51,
    elevation: 15,
    justifyContent: 'center'
  } as ViewStyle,

  Input: {
    position: 'absolute',
    zIndex: Z_INDEX_BLOCKS.PERCENTAGE,
    left: (Device.tableWidth - cardWidth - percentageWidth) / 2 + (20 * Device.tableScale),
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
  } as TextStyle,

  ShowCardIcon: {
    height: 10,
    width: 16,
    display: 'none',
    alignSelf: 'flex-start',
    top: cardHeight / 2 + 6 * Device.tableScale,
    elevation: 20,
  } as ImageStyle,

  ShowCardIconNew: {
    // top: cardHeight / 2 - 2 * Device.tableScale,
    zIndex: Z_INDEX_BLOCKS.SHOW_CARD_EYE_ICON
  } as ImageStyle

})
