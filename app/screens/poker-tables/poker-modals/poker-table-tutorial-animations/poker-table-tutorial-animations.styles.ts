import { StyleSheet, ViewStyle } from 'react-native'
import { Device } from '@utils'
import { colors, fonts } from '@theme'

export const styles = StyleSheet.create({
  ArrowLottiesContainer: {
    position: 'absolute',
    top: Device.tableShift - 10
  } as ViewStyle,

  Arrow1: {
    position: 'absolute',
    top: 65,
    left: 82,
    height: Device.tableHeight / 1.6,
    width: 180,
  },

  Arrow2: {
    position: 'absolute',
    top: 70,
    left: 5,
    height: Device.tableHeight / 1.7,
    width: 180,
  },

  Arrow3: {
    position: 'absolute',
    height: 175,
    width: Device.screenWidth,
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
