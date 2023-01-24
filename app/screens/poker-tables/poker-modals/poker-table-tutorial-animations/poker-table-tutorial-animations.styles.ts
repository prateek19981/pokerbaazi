import { StyleSheet, ViewStyle } from 'react-native'
import { Device } from '@utils'
import { colors, fonts } from '@theme'

export const styles = StyleSheet.create({
  ArrowLottiesContainer: {
    position: 'absolute',
    width: Device.screenWidth,
    height: Device.screenHeight,
    top: Device.tableShift - 40 * Device.tableScale
  } as ViewStyle,

  Arrow1: {
    position: 'absolute',
    top: Device.isIOS ? Device.tableHeight / 9.5 : Device.tableHeight / 6.5,
    right: 0,
    height: Device.screenHeight / 2,
    width: Device.screenWidth / 2.3,
  },

  Arrow2: {
    position: 'absolute',
    top: Device.isIOS ? Device.tableHeight / 7.5 : Device.tableHeight / 5.1,
    left: 5 * Device.tableScale,
    height: Device.screenHeight / 2.5,
    width: Device.screenWidth / 2.3,
  },

  Arrow3: {
    position: 'absolute',
    height: Device.screenWidth / 1.9,
    width: Device.screenWidth - 10,
    transform: [{ rotate: '-1deg' }]
  },

  PlaceholderContainer: {
    flexDirection: 'row',
    position: 'absolute',
    top: Device.tableHeight / 2.05 + Device.tableShift,
    left: Device.screenWidth / 5 + 18 * Device.tableScale,
  },

  FlopPlaceholderImg: {
    /** Single card width is 45 * Device.tableScale and for showing flop we need to cover 3 cards */
    width: 2.2 * 45 * Device.tableScale,
    height: 20,
    alignItems: 'center',
  },

  FlopText: {
    color: colors.palette.white,
    fontSize: 11,
    fontFamily: fonts.regular,
    marginTop: 5,
    opacity: 0.8
  },

  TurnText: {
    width: 45 * Device.tableScale,
    color: colors.palette.white,
    fontSize: 11,
    fontFamily: fonts.regular,
    marginTop: 5,
    marginLeft: 32 * Device.tableScale,
    opacity: 0.8
  },

  RiverText: {
    width: 45 * Device.tableScale,
    color: colors.palette.white,
    fontSize: 11,
    fontFamily: fonts.regular,
    marginTop: 5,
    opacity: 0.8
  }
})
