import { createStyleSheet, fonts } from '@theme'
import { ImageStyle, TextStyle, ViewStyle } from 'react-native'

export const makeStyle = createStyleSheet((colors) => ({
  InnerContainer1: {
    paddingVertical: 24,
    paddingHorizontal: 16,
    justifyContent: 'flex-start',
    alignItems: 'center'
  } as ViewStyle,

  ImageAicIcons: {
    marginTop: 20,
    height: 80,
    width: 80
  } as ImageStyle,

  TextStyle: {
    marginTop: 28,
    marginBottom: 11,
    color: colors.palette.goldAE,
    fontFamily: fonts.bold,
    fontSize: 20
  } as TextStyle,

  HelpTextStyle: {
    marginBottom: 4,
    color: colors.palette.gre7A7,
    fontSize: 14,
    fontFamily: fonts.medium
  },

  UsernameTextStyle: {
    marginBottom: 4,
    color: colors.palette.grey373,
    marginRight: 2
  },

  TextRow: {
    flexWrap: 'wrap',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: 10,
    marginBottom: 45
  },

  AvatarImg: {
    marginHorizontal: 8,
    height: 24,
    width: 24
  },

  BtnHelpTextStyle: {
    color: colors.palette.gre7A7,
    fontFamily: fonts.medium,
    fontSize: 11
  },

  ChangeNowBtn: {
    width: '100%',
    marginTop: 12,
    marginBottom: 10,
    height: 48,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 8,
    backgroundColor: colors.palette.yellowB5
  } as ViewStyle,

  ChangeNowBtnText: {
    color: colors.palette.white,
    fontFamily: fonts.medium,
    fontSize: 16
  } as TextStyle
}))
