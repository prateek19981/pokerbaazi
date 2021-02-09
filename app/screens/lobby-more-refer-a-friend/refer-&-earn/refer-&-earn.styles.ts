import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@utils'

export const styles = StyleSheet.create({
  TitleContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
  },
  Container: {
    flex: 1,
    backgroundColor: colors.palette.white,
    // height: '100%',
    // paddingBottom: 15,
  } as ViewStyle,

  TopInnerContainer: {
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
    height: Device.verticalScale(30),
    borderStyle: 'dashed',
    borderColor: colors.palette.grey70,
    paddingHorizontal: 16,
    marginTop: 20,
    borderWidth: 1,
    borderRadius: 4,
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
  } as ViewStyle,

  ReferCode: {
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

  MoreToEarnView: {
    flex: 0.4,
    alignSelf: 'center',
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
    fontFamily: fonts.semibold,
    fontSize: 18,
    lineHeight: 21,
    textAlign: 'center',
  } as TextStyle,

  ShareInfo: {
    fontSize: 12,
    textAlign: 'center',
    lineHeight: 17,
    marginTop: Device.verticalScale(19),
    color: colors.palette.grey6C,
  } as TextStyle,

  SocialIcon: {
    marginTop: 12,
    flexDirection: 'row',
    justifyContent: 'center',
  } as ViewStyle,

  ShareButton: {
    marginTop: Device.verticalScale(13),
    backgroundColor: colors.palette.green22,
    borderRadius: 5,
    height: Device.verticalScale(30),
  } as ViewStyle,

  ShareButtonText: {
    textAlign: 'center',
    lineHeight: 20,
    fontSize: 14,
  } as TextStyle,

  InformCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  } as ViewStyle,

  FriendInvitedCard: {
    height: Device.verticalScale(64),
    width: Device.horizontalScale(142),
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 28,
  } as ViewStyle,

  FriendInvitedText: {
    fontSize: 18,
    textAlign: 'center',
    lineHeight: 25,
  } as TextStyle,

  DetailText: {
    fontSize: 14,
    textAlign: 'center',
    lineHeight: 20,
    color: colors.palette.grey5D,
  } as TextStyle,

  ImageContainer: {
    height: Device.verticalScale(160),
    width: Device.verticalScale(160 * 1.47),
    marginHorizontal: 16,
    alignSelf: 'center',
  } as ViewStyle,

  MH10: {
    marginHorizontal: 10
  },

  Rakeback: {
    height: 30,
    width: 30
  } as ImageStyle,

})
