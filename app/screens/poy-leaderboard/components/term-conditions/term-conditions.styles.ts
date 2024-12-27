import { createStyleSheet, fonts } from '@theme'
import { ImageStyle, TextStyle, ViewStyle } from 'react-native'

export const makeStyles = createStyleSheet((colors) => ({
  InstagramViewActionArrow: {
    height: 32,
    width: 32,
    borderRadius: 8,
    alignItems: 'flex-end',
    justifyContent: 'center'
  },

  InstagramViewActionArrowImg: {
    marginTop: 4,
    width: 16,
    height: 16,
    transform: [{ rotate: '360deg' }]
  },

  TermsConditionsView: {
    marginHorizontal: 16,
    marginVertical: 12,
    borderRadius: 16,
    padding: 8,
    paddingRight: 16,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.palette.blueF4
  } as ViewStyle,

  TermIconStyle: {
    height: 32,
    width: 32,
    marginRight: 8
  } as ImageStyle,

  TermTitleBox: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center'
  } as ViewStyle,

  TermTitle: {
    color: colors.palette.black212,
    fontSize: 14,
    fontFamily: fonts.medium,
    lineHeight: 20
  } as TextStyle,

  TermTitleBold: {
    fontFamily: fonts.semibold,
    marginRight: 2
  } as TextStyle
}))
