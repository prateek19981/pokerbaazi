import {ImageStyle, StyleSheet, TextStyle, ViewStyle} from 'react-native'
import {Color} from '../../../utils/colors'

export default StyleSheet.create({
  BlueText: {
    fontSize: 14,
    color: Color.BLUE_01,
    fontFamily: 'FiraSans-Regular',
    paddingLeft: 2,
  } as TextStyle,

  BottomContactView: {
    position: 'absolute',
    right: 7,
    left: 8,
    height: 69,
    backgroundColor: Color.WHITE,
    borderRadius: 4,
    borderColor: Color.GREY_EC,
    borderWidth: 1,
    flexDirection: 'row',
    alignItems: 'center',
    paddingRight: 8,
  } as ViewStyle,

  EmailText: {
    lineHeight: 19,
    fontSize: 16,
    color: Color.BLACK_3C,
    fontFamily: 'FiraSans-Medium',
    alignSelf: 'center',
    marginTop: 7,
  } as TextStyle,

  GreyText: {
    fontSize: 14,
    color: Color.GREY_8B,
    fontFamily: 'FiraSans-Regular',
  } as TextStyle,

  GreyTextFirst: {
    fontSize: 14,
    color: Color.GREY_8B,
    fontFamily: 'FiraSans-Regular',
    marginTop: 38,
    alignSelf: 'center',
  } as TextStyle,

  GreyTextSecond: {
    marginLeft: 14,
    fontSize: 14,
    color: Color.GREY_8B,
    fontFamily: 'FiraSans-Regular',
  } as TextStyle,

  MailIcon: {
    marginLeft: 16,
  } as ImageStyle,

  ResendBlueText: {
    lineHeight: 17,
    fontSize: 14,
    color: Color.BLUE_01,
    fontFamily: 'FiraSans-Regular',
    alignSelf: 'center',
    marginTop: 7,
  } as TextStyle,

  ResendLinkText: {
    lineHeight: 14,
    fontSize: 12,
    color: Color.GREY_9B,
    fontFamily: 'FiraSans-Regular',
    alignSelf: 'center',
    marginTop: 29,
  } as TextStyle,

  ResendMailIcon: {
    marginTop: 40,
    alignSelf: 'center',
  } as ImageStyle,

  ResendMailTouchable: {
    width: 86,
    alignSelf: 'center',
  } as ViewStyle,

  Root: {
    flex: 1,
    backgroundColor: Color.GREY_F5,
  } as ViewStyle,

  contactUsContainer: {
    flexDirection: 'row',
    marginLeft: 14,
  },

  headerContainer: {
    zIndex: 1000,
  },
})
