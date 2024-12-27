import { Device } from '@baazi-games/rn-utils-device'
import { createStyleSheet, fonts } from '@theme'
import { TextStyle, ViewStyle } from 'react-native'

export const makeStyles = createStyleSheet((colors) => ({
  StartsInImgView: {
    position: 'relative',
    width: Device.screenWidth,
    height: Device.screenWidth * 1.05
  } as ViewStyle,

  StartsInImgModalView: {
    position: 'relative',
    width: '100%',
    height: '100%'
  } as ViewStyle,

  PoyHeaderTitleView: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    justifyContent: 'center'
  } as ViewStyle,

  TopText: {
    width: '100%',
    fontSize: 16,
    lineHeight: 24,
    paddingTop: 4,
    letterSpacing: 0.08,
    color: colors.palette.greyF2,
    fontFamily: fonts.semibold,
    textAlign: 'center'
  },
  HeaderGradient: {
    height: 40,
    width: '100%',
    top: 0,
    position: 'absolute'
  },

  StartsInDateView: {
    alignItems: 'center',
    justifyContent: 'center',
    position: 'absolute',
    bottom: Device.screenWidth * 1.05 * 0.06,
    left: 0,
    right: 0
  } as ViewStyle,

  LiveView: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 16,
    paddingVertical: 10,
    width: '80%',
    borderRadius: 62,
    borderColor: colors.palette.white12
  } as ViewStyle,

  LiveText: {
    textAlign: 'center',
    fontFamily: fonts.medium,
    fontSize: 12,
    lineHeight: 16,
    color: colors.palette.grey909
  } as TextStyle,

  LeaderboardStarts: {
    fontFamily: fonts.medium,
    fontSize: 16,
    lineHeight: 20,
    marginBottom: 8,
    color: colors.palette.white
  } as TextStyle,

  StartsInBadgeView: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'center',
    paddingBottom: Math.max(0.055 * Device.screenWidth, 24),
    height: Math.max(0.19932432432432431 * Device.screenWidth, 59),
    width: Device.screenWidth
  },

  StartsInValueText: {
    fontFamily: fonts.bold,
    fontSize: 30,
    color: colors.palette.orangeC3E
  } as TextStyle,

  StartsInUnitText: {
    fontFamily: fonts.bold,
    fontSize: 20,
    marginBottom: 3,
    marginRight: 2,
    color: colors.palette.orangeC3E
  } as TextStyle
}))
