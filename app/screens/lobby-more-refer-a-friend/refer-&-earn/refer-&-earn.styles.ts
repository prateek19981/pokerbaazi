import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'

export const styles = StyleSheet.create({
  TitleContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
  },
  Container: {
    flex: 1,
    backgroundColor: colors.palette.white,
    height: '100%',
    padding: 0,
  } as ViewStyle,

  TopInnerContainer: {
    flex: 1,
    marginHorizontal: 30,
  } as ViewStyle,

  MainHeading: {
    fontSize: 18,
    textAlign: 'center',
    lineHeight: 25,
    fontFamily: fonts.medium,
    marginTop: 12,
  } as TextStyle,

  ReferCodeContainer: {
    flex: 1,
    height: 50,
    borderStyle: 'dashed',
    borderColor: colors.palette.grey70,
    paddingHorizontal: 16,
    // paddingVertical: 10,
    marginTop: 20,
    borderWidth: 1,
    borderRadius: 4,
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
  } as ViewStyle,

  ReferCode: {
    // flex: 1,
    color: colors.palette.grey6C,
    textAlign: 'left',
    fontSize: 20,
    lineHeight: 28,
  } as TextStyle,

  Flex: {
    flex: 1,
  } as ViewStyle,

  TitleText: {
    fontSize: 16,
    color: colors.palette.white,
    paddingLeft: 4,
    fontFamily: fonts.regular,
  } as TextStyle,

  BlurStyle: {
    position: 'absolute',
    top: -30,
    left: -30,
    bottom: 0,
    right: 0,
  } as ViewStyle,

  CrossIconStyle: {
    bottom: 40,
    position: 'absolute',
    alignSelf: 'center',
  },

  MoreToEarnView: {
    flex: 0.4,
    justifyContent: 'center',
  } as ViewStyle,

  MoreToEarnText: {
    color: colors.palette.blue00,
    marginTop: 4,
    fontFamily: fonts.regular,
    fontSize: 12,
    lineHeight: 14,
    textAlign: 'center',
  } as TextStyle,

  MoreToEarnAmount: {
    position: 'relative',
    fontFamily: fonts.semibold,
    fontSize: 18,
    lineHeight: 21,
    textAlign: 'center',
  } as TextStyle,

  ShareInfo: {
    fontSize: 12,
    textAlign: 'center',
    lineHeight: 17,
    marginTop: 32,
    color: colors.palette.grey6C,
  } as TextStyle,

  SocialIcon: {
    flex: 1,
    marginTop: 12,
    flexDirection: 'row',
    justifyContent: 'center',
    // paddingHorizontal: 80,
  } as ViewStyle,

  ShareButton: {
    backgroundColor: colors.palette.green22,
    borderRadius: 5,
    height: 50,
  } as ViewStyle,

  ShareButtonText: {
    textAlign: 'center',
    lineHeight: 20,
    fontSize: 14
  } as TextStyle,

  InformCard: {
    flex: 2,
    flexDirection: 'row',
    marginVertical: 28,
    alignItems: 'center'
  } as ViewStyle,

  FriendInvitedCard: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 12
  } as ViewStyle,

  FriendInvitedText: {
    fontSize: 18,
    textAlign: 'center',
    lineHeight: 25
  } as TextStyle,

  DetailText: {
    fontSize: 14,
    textAlign: 'center',
    lineHeight: 20,
    color: colors.palette.grey5D
  } as TextStyle,
})
