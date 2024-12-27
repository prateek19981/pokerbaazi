import { createStyleSheet, fonts } from '@theme'
import { ImageStyle, TextStyle, ViewStyle } from 'react-native'

export const makeStyles = createStyleSheet((colors) => ({
  InstagramView: {
    marginHorizontal: 16,
    marginVertical: 12,
    marginBottom: 4
  } as ViewStyle,

  InstagramViewTitle: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginVertical: 16
  } as ViewStyle,

  InstagramViewBg: {
    height: 12,
    width: 48
  } as ImageStyle,

  InstagramViewBg2: {
    transform: [{ rotate: '180deg' }]
  } as ImageStyle,

  InstagramViewActionArrow: {
    height: 32,
    width: 32,
    borderRadius: 8,
    backgroundColor: colors.palette.white,
    alignItems: 'center',
    justifyContent: 'center'
  },

  InstagramViewActionArrowImg: {
    marginLeft: 6,
    marginTop: 4,
    width: 16,
    height: 16,
    transform: [{ rotate: '360deg' }]
  },

  InstagramViewTitleText: {
    marginHorizontal: 16,
    color: colors.palette.black212,
    fontSize: 16,
    fontFamily: fonts.semibold,
    lineHeight: 24
  } as TextStyle,

  InstagramViewAction: {
    backgroundColor: colors.palette.pinkFDF,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.palette.black008,
    paddingVertical: 8,
    paddingRight: 16,
    paddingLeft: 8,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8
  } as ViewStyle,

  InstagramIcon: {
    width: 48,
    height: 48,
    marginRight: 16
  } as ImageStyle,

  InstagramViewActionText: {
    flex: 1
  } as ViewStyle,

  InstagramTitle: {
    color: colors.palette.grey909,
    fontSize: 12,
    fontFamily: fonts.medium,
    lineHeight: 16
  } as TextStyle,

  InstagramSubTitle: {
    color: colors.palette.black212,
    fontSize: 14,
    fontFamily: fonts.semibold,
    lineHeight: 20
  } as TextStyle
}))
