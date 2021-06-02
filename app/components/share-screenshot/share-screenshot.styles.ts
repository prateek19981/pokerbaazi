import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@utils'

export const IconWidth = 24
const SCREENSHOT_WIDTH = 150
const SCREENSHOT_HEIGHT = SCREENSHOT_WIDTH * Device.screenAspectRatio

export const styles = StyleSheet.create({

  Container: {
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
  } as ViewStyle,

  ShareContainer: {
    flexDirection: 'column',
    maxWidth: 360,
    backgroundColor: colors.palette.black18,
    borderRadius: 10,
    padding: 14,
  } as ViewStyle,

  ShareBodyContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
  } as ViewStyle,

  ShareSocialMediaContainer: {
    justifyContent: 'center',
  } as ViewStyle,

  ShareSocialMediaRowContainer: {
    marginVertical: 12,
    flexDirection: 'row',
    justifyContent: 'center',
  } as ViewStyle,

  ShareHelperText: {
    color: colors.palette.white,
    fontSize: 16,
    fontFamily: fonts.regular,
    textAlign: 'center',
  } as TextStyle,

  SocialIconText: {
    color: colors.palette.white,
    fontSize: 14,
    fontFamily: fonts.regular,
    marginTop: 10,
  } as TextStyle,

  SocialIcon: {
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: 2,
    width: 75
  } as ViewStyle,

  ShareButton: {
    backgroundColor: colors.palette.green4E,
    justifyContent: 'center',
    alignItems: 'center',
    height: 50,
    borderRadius: 8,
    marginVertical: 14,
    marginHorizontal: 20,
    flexDirection: 'row',
    alignSelf: 'center',
    paddingHorizontal: 40,
  },

  ShareButtonText: {
    color: colors.palette.white,
    fontSize: 18,
    fontFamily: fonts.regular
  },

  Screenshot: {
    width: SCREENSHOT_WIDTH,
    height: SCREENSHOT_HEIGHT,
    borderRadius: 10
  } as ImageStyle,

})
