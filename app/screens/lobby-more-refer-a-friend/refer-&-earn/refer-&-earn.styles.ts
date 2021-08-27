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
    paddingHorizontal: 16,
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
    justifyContent: 'flex-end',
  } as ImageStyle,

  MH10: {
    marginHorizontal: 10,
  },

  RakeBack: {
    height: 24,
    width: 24,
  } as ImageStyle,

  WorkingText: {
    fontSize: 10,
    textAlign: 'right',
    color: colors.palette.white,
    padding: 8,
  },

  HowItWorksContainer: {
    marginTop: 22,
    marginBottom: 24,
  },

  HowItWorksHeading: {
    fontSize: 18,
    fontFamily: fonts.semibold,
    marginBottom: 8,
    marginLeft: 4,
  },

  HowItWorksSubHeading: {
    fontSize: 12,
    fontFamily: fonts.medium,
    color: colors.palette.grey6C,
    marginBottom: 18,
    marginLeft: 4,
  },

  HowItWorksBonusBlock: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 24,
    width: '100%',
  },

  HowItWorksBonusImage: { width: 72, height: 56, marginRight: 16 },

  HowItWorksText: {
    fontSize: 12,
    color: colors.palette.grey6C,
    width: '100%',
  },

  HowItWorksSubText: {
    fontSize: 14,
    fontFamily: fonts.medium,
    width: Device.screenWidth - 128,
  },

  HowItWorksFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignSelf: 'center',
    width: 200,
  },

  HowItWorksButton: {
    borderWidth: 1,
    borderColor: colors.palette.blue67,
    width: 96,
    height: 32,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 4,
  },

  HowItWorksButtonText: {
    fontSize: 12,
    fontFamily: fonts.regular,
    color: colors.palette.blue67,
  },

  MoreFriendsBanner: {
    height: 176,
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    borderTopLeftRadius: 4,
    borderTopRightRadius: 4,
    marginTop: 24
  },

  MoreFriendsBannerImage: {
    width: 144,
    height: 144,
  },

  MoreFriendsText: {
    fontFamily: fonts.medium,
    fontSize: 20,
    color: colors.palette.white,
  },

  MB6: {
    marginBottom: 6,
  },

  BonusBlock: {
    paddingHorizontal: 9,
    paddingBottom: 10,
  },

  Separator: {
    position: 'absolute',
    top: 27,
    left: 20,
    borderWidth: 1,
    borderColor: colors.palette.greyC4,
    height: 1,
    width: Device.screenWidth - 142,
    borderStyle: 'dashed',
  },

  // JourneySection: {
  //   flexDirection: 'row',
  //   justifyContent: 'space-between',
  //   alignItems: 'center',
  //   marginTop: 8,
  //   marginBottom: 16,
  //   marginHorizontal: 18,
  // },

  JourneySectionBlock: {
    alignItems: 'center',
    marginVertical: 12
  },

  JourneySectionText: {
    fontSize: 13,
    fontFamily: fonts.regular,
    color: colors.palette.gray8C,
    marginTop: 6,
  },

  JourneySectionAmount: {
    fontFamily: fonts.medium,
    fontSize: 16,
    marginLeft: 4,
    marginTop: 1,
  },

  BonusImage: {
    width: 56,
    height: 56,
  },

  Row: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  MoneyImage: {
    width: 16,
    height: 16,
  },

  ProgressBarContainer: {
    width: '100%',
    height: 1.8,
    backgroundColor: colors.palette.greyE8,
  },

  ProgressBar: {
    position: 'absolute',
    backgroundColor: colors.palette.green4D,
    height: 1.8,
  },

  MilestoneInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
  },

  MilestoneHeadingText: {
    color: colors.palette.green4D,
    fontSize: 11,
    fontFamily: fonts.medium,
  },

  MilestoneAmount: {
    color: colors.palette.blackFF,
    fontSize: 11,
    fontFamily: fonts.medium,
  },

  MilestoneText: {
    color: colors.palette.black5F,
    fontSize: 11,
    fontFamily: fonts.regular,
  },

  Button: {
    marginVertical: 16,
  },

  ButtonText: {
    fontSize: 14,
    color: colors.palette.white,
  },

  WithdrawNowButton: {
    flex: 1,
    backgroundColor: colors.palette.cyan0F,
    marginRight: 7,
  },

  BonusEarnedHeaderText: {
    color: colors.palette.gray8C,
    fontSize: 10,
    fontFamily: fonts.regular,
    marginBottom: 5,
  },

  BonusEarnedSection: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    height: 72,
    marginBottom: 24,
  },

  BonusEarnedBlock: {
    alignItems: 'center',
  },

  BonusEarnedText: {
    fontSize: 13,
    // fontSize: 9,
    fontFamily: fonts.regular,
    color: colors.palette.gray8C,
  },

  BonusEarnedLink: {
    fontSize: 10,
    fontFamily: fonts.regular,
    color: colors.palette.blue67,
    textDecorationLine: 'underline',
    textDecorationColor: colors.palette.blue67,
    marginTop: 3,
  },

  ModalIcon: {
    alignItems: 'center',
    position: 'absolute',
    right: 0,
    left: 0,
    zIndex: 1,
  } as ViewStyle,

  InviteBanner: {
    height: 152,
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    paddingHorizontal: 16,
    borderTopLeftRadius: 4,
    borderTopRightRadius: 4,
  },

  InviteBannerImage: {
    width: 136,
    height: 136,
    top: 20,
  },

  InviteFriendBannerText: {
    fontFamily: fonts.medium,
    fontSize: 16,
    color: colors.palette.white,
    textAlign: 'center',
  },

  InviteFriendSection: {
    paddingHorizontal: 9,
    paddingBottom: 10,
  },

  InviteFriendValueText: {
    marginLeft: 0,
  },

  NudgeButton: {
    flex: 1,
    backgroundColor: colors.palette.green800,
    height: 40,
    width: Device.screenWidth / 2.20,
    textAlign: "center",
    alignSelf: "center"
  },

  FriendsEarningBanner: {
    width: '100%',
    height: 152,
    marginBottom: 24,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    paddingHorizontal: 16,
    borderTopLeftRadius: 4,
    borderTopRightRadius: 4,
  },

  ViewAllBannerButton: {
    position: 'absolute',
    right: 0,
    bottom: 0,
    margin: 10,
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 5,
    paddingLeft: 20
  },

  ViewAllButtonText: {
    color: colors.palette.white,
    fontSize: 14,
    marginRight: 8
  },
})
