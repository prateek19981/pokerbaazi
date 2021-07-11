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
    marginHorizontal: 10,
  } as ViewStyle,

  MainHeading: {
    fontSize: 18,
    textAlign: 'center',
    lineHeight: 25,
    fontFamily: fonts.medium,
    marginTop: 12,
  } as TextStyle,

  ReferCodeContainer: {
    height: Device.verticalScale(32),
    borderStyle: 'dashed',
    borderColor: colors.palette.grey70,
    paddingHorizontal: 16,
    marginTop: 20,
    borderWidth: 1,
    borderRadius: 4,
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginHorizontal: 16,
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
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: Device.verticalScale(13),
    backgroundColor: colors.palette.green22,
    borderRadius: 5,
    height: Device.verticalScale(32),
    marginHorizontal: 16,
  } as ViewStyle,

  ShareButtonText: {
    textAlignVertical: 'center',
    textAlign: 'center',
    fontSize: 14,
  } as TextStyle,

  InformCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  } as ViewStyle,

  FriendInvitedCard: {
    height: Device.verticalScale(70),
    width: Device.horizontalScale(110),
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 28,
    // paddingHorizontal: 12,
  } as ViewStyle,

  FriendInvitedText: {
    fontSize: 16,
    textAlign: 'center',
    lineHeight: 20,
  } as TextStyle,

  DetailText: {
    fontSize: 12,
    textAlign: 'center',
    lineHeight: 20,
    color: colors.palette.grey5D,
  } as TextStyle,

  ReferImage: {
    height: 150,
    // width: 375,
    resizeMode: 'cover',
    justifyContent: 'flex-end'
  } as ImageStyle,

  MH10: {
    marginHorizontal: 10
  },

  RakeBack: {
    height: 24,
    width: 24
  } as ImageStyle,

  WorkingText: {
    fontSize: 10,
    textAlign: 'right',
    color: colors.palette.white,
    padding: 8
  }

})
