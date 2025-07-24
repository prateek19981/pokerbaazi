import { createStyleSheet, fonts, palette } from '@theme'
import { ImageStyle, TextStyle, ViewStyle } from 'react-native'

export const makeStyles = createStyleSheet((colors) => ({
  InstagramView: {
    marginHorizontal: 16,
    marginBottom: 24
  } as ViewStyle,

  InstagramViewTitle: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16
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
    backgroundColor: colors.palette.grey010,
    alignItems: 'center',
    justifyContent: 'center'
  } as ImageStyle,

  InstagramViewActionArrowImg: {
    marginLeft: 6,
    marginTop: 4,
    width: 16,
    height: 16,
    transform: [{ rotate: '360deg' }]
  },

  InstagramViewTitleText: {
    marginHorizontal: 16,
    color: colors.palette.greyA6A,
    fontSize: 16,
    fontFamily: fonts.semibold,
    lineHeight: 24
  } as TextStyle,

  InstagramViewAction: {
    backgroundColor: colors.palette.whiteT08,
    padding: 16,
    borderTopLeftRadius: 8,
    borderTopRightRadius: 8,
    flexDirection: 'row',
    alignItems: 'center'
  } as ViewStyle,

  sepratorContainer: {
    backgroundColor: colors.palette.whiteT08,
    paddingHorizontal: 16
  } as ViewStyle,

  seprator: {
    height: 0.5,
    backgroundColor: palette.grey08,
    width: '100%'
  } as ViewStyle,

  YoutubeViewAction: {
    backgroundColor: colors.palette.whiteT08,
    padding: 16,
    borderBottomLeftRadius: 8,
    borderBottomRightRadius: 8,
    flexDirection: 'row',
    alignItems: 'center'
  } as ViewStyle,

  InstagramIcon: {
    width: 32,
    height: 32,
    marginRight: 16
  } as ImageStyle,

  InstagramViewActionText: {
    flex: 1
  } as ViewStyle,

  InstagramTitle: {
    color: colors.palette.white,
    fontSize: 14,
    fontFamily: fonts.semibold,
    lineHeight: 16,
    flex: 1

  } as TextStyle
}))
