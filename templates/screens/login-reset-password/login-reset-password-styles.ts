import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '../../../app/theme'

export default StyleSheet.create({
  BlueText: {
    fontSize: 14,
    fontFamily: fonts.regular,
    color: colors.palette.blue_01,
    paddingLeft: 2,
  } as TextStyle,

  BottomContactContainer: {
    flex: 1,
    justifyContent: 'flex-end',
  } as ViewStyle,

  BottomContactView: {
    position: 'absolute',
    right: 7,
    left: 8,
    height: 69,
    backgroundColor: colors.palette.white,
    borderRadius: 4,
    borderColor: colors.palette.grey_EC,
    borderWidth: 1,
    flexDirection: 'row',
    alignItems: 'center',
    paddingRight: 8,
  } as ViewStyle,

  EmailText: {
    lineHeight: 19,
    fontSize: 16,
    color: colors.palette.black_3C,
    fontFamily: fonts.medium,
    alignSelf: 'center',
    marginTop: 7,
  } as TextStyle,

  GreyText: {
    fontSize: 14,
    fontFamily: fonts.regular,
    color: colors.palette.grey_8B,
  } as TextStyle,

  GreyTextFirst: {
    fontSize: 14,
    color: colors.palette.grey_8B,
    marginTop: 38,
    alignSelf: 'center',
  } as TextStyle,

  GreyTextSecond: {
    marginLeft: 14,
    fontSize: 14,
    color: colors.palette.grey_8B,
  } as TextStyle,

  MailIcon: {
    marginLeft: 16,
  },

  ResendBlueText: {
    lineHeight: 17,
    fontSize: 14,
    fontFamily: fonts.regular,
    color: colors.palette.blue_01,
    alignSelf: 'center',
    marginTop: 7,
  } as TextStyle,

  ResendLinkText: {
    lineHeight: 14,
    fontSize: 12,
    fontFamily: fonts.regular,
    color: colors.palette.grey_9B,
    alignSelf: 'center',
    marginTop: 29,
  } as TextStyle,

  ResendMailIcon: {
    marginTop: 40,
    alignSelf: 'center',
  },

  ResendMailTouchable: {
    width: 86,
    alignSelf: 'center',
  } as ViewStyle,

  Root: {
    flex: 1,
    backgroundColor: colors.palette.grey_F5,
  } as ViewStyle,

  ContactUsContainer: {
    flexDirection: 'row',
    marginLeft: 14,
  } as ViewStyle,
})
