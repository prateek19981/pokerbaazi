import { Device } from '@baazi-games/rn-utils-device'
import { createStyleSheet, fonts } from '@theme'
import { ImageStyle, TextStyle, ViewStyle } from 'react-native'

export const makeStyles = createStyleSheet((colors) => ({
  Highlights: {
    paddingVertical: 16,
    marginVertical: 12,
    backgroundColor: colors.palette.blueF4
  } as ViewStyle,

  HighlightsRow: {
    width: '100%',
    justifyContent: 'center',
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16
  } as ViewStyle,

  HighlightsForward: {
    height: 24,
    width: 24
  } as ImageStyle,

  StarStyle: {
    height: 8,
    width: 8
  } as ImageStyle,

  HighlightsText: {
    marginHorizontal: 8,
    fontSize: 16,
    lineHeight: 24,
    fontFamily: fonts.bold,
    color: colors.palette.black212
  } as TextStyle,

  MarginRightIcon: {
    marginRight: 16
  },

  RotateImg: {
    transform: [{ rotate: '180deg' }],
    marginRight: 16
  } as ImageStyle,

  BannerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center'
  },

  BannerStyle: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    height: (346 / 260) * (Device.screenWidth - 120),
    width: Device.screenWidth - 120
  } as ImageStyle
}))
