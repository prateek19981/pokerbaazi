import { Device } from '@baazi-games/rn-utils-device'
import { colors, fonts } from '@theme'
import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { Z_INDEX_MODALS } from '../../poker-table-view/poker-table-view.config'
import { actionBottomPlacement } from '../constants'

export const styles = StyleSheet.create({
  Container: {
    position: 'absolute',
    width: Device.screenWidth,
    bottom: actionBottomPlacement,
    zIndex: Z_INDEX_MODALS.PLAYER_ACTION,
    alignItems: 'center',
    flexDirection: 'row',
    paddingHorizontal: 5,
    justifyContent: 'space-between'
  },

  PotAmount: {
    color: colors.palette.yellowF7,
    fontSize: 12,
    fontFamily: fonts.medium
  } as TextStyle,

  Pot: {
    flexDirection: 'row'
  } as ViewStyle,

  TotalPot: {
    color: colors.text,
    fontFamily: fonts.medium,
    fontSize: 12
  } as TextStyle,

  ButtonChop: {
  } as ViewStyle,

  ButtonNoChop: {
  } as ViewStyle,

  ImageBackground: {
    marginHorizontal: Device.tableWidth * -1.35,
    height: 40,
    width: Device.tableWidth * 0.43,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },

  ArrowRight: {
  },

  KnowMore: {
    color: colors.palette.grey909,
    fontSize: 9
  },

  InfoButton: {
    flexDirection: 'row',
    alignItems: 'center'
  },

  Timer: {},

  ProgressNumber: {
    color: colors.palette.white,
    fontSize: 16,
    textAlign: 'center',
    position: 'absolute',
    left: 0,
    top: 0,
    right: 0,
    bottom: 0,
    padding: 0,
    includeFontPadding: false
  },

  H40: {
    color: colors.palette.white,
    marginRight: 6,
    // position: 'absolute',
    height: 28,
    width: 28,
  }
})
