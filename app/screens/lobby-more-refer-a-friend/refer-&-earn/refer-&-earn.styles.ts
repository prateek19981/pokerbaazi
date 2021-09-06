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
    paddingHorizontal: 16,
    paddingTop: 22,
  } as ViewStyle,

  LoaderContainer: {
    flex: 1,
    height: Device.screenHeight - 550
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

  EarnMoreText: {
    color: colors.palette.blue67,
    fontFamily: fonts.bold,
    fontSize: 12
  },

  HowItWorksBonusImage: {
    width: 72,
    height: 56,
    marginRight: 12
  },

  HowItWorksSubText: {
    fontSize: 12,
    color: colors.palette.grey6C,
  },
  FixedWidthText: {
    width: Device.screenWidth - 128,
  },
  HowItWorksText: {
    fontSize: 14,
    fontFamily: fonts.medium,
    marginBottom: 2
  },

  HintText: {
    fontSize: 10,
    color: colors.palette.grey6C,
    textAlign: 'right'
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
    height: 150,
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: "flex-start",
    borderRadius: 5,
    overflow: "hidden"
  },

  BannerImage: {
    width: "42%",
    height: 125,
    marginRight: 15,
    marginTop: 25
  },

  InviteBannerImage: {
    width: "42%",
    height: 135,
    marginRight: 15,
    marginTop: 16
  },

  EarnMoreBanner: {
    height: 170,
    width: '100%',
  },

  MoreFriendsText: {
    fontFamily: fonts.medium,
    fontSize: 16,
    color: colors.palette.black110,
  },

  NoFriendsInvitedText: {
    fontFamily: fonts.medium,
    fontSize: 12,
    color: colors.palette.black110,
  },

  NoFriendsInvitedBanner: {
    overflow: "hidden",
    borderRadius: 5,
    width: '100%',
  },

  MT6: {
    marginTop: 6,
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

  JourneySectionBlock: {
    alignItems: 'center',
    marginTop: 15,
    marginBottom: 4,
  },

  JourneySectionText: {
    fontSize: 13,
    fontFamily: fonts.regular,
    color: colors.palette.gray8C,
  },

  TotalFriendsInvited: {
    fontFamily: fonts.medium,
    fontSize: 17,
    color: colors.palette.black110,
    marginTop: 1,
    marginLeft: 1
  },

  JourneySectionAmount: {
    fontFamily: fonts.medium,
    fontSize: 16,
    marginLeft: 4,
  },

  BonusImage: {
    width: 40,
    height: 40,
  },

  Row: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  MoneyImage: {
    width: 16,
    height: 16,
  },

  GroupImage: {
    width: 122,
    height: 122,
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
    paddingVertical: 5
  },

  BonusEarnedBlock: {
    alignItems: 'center',
  },

  BonusEarnedText: {
    fontSize: 12,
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
    height: 150,
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    borderTopLeftRadius: 4,
    borderTopRightRadius: 4,
    overflow: "hidden"
  },

  InviteFriendSection: {
    paddingHorizontal: 9,
    paddingBottom: 10,
  },

  InviteFriendValueText: {
    marginLeft: 0,
  },

  equals: {
    fontSize: 16,
    fontFamily: fonts.medium,
    color: colors.palette.blue67,
    marginHorizontal: 6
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
    borderRadius: 5,
    flexDirection: 'row',
    alignItems: 'center',
    overflow: "hidden",
    justifyContent: 'space-around',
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

  BannerSubHeading: {
    fontSize: 12,
    fontFamily: fonts.regular,
    color: colors.palette.gray8C,
  },

  InviteFriendsSubText: {
    fontSize: 12,
    color: colors.palette.gray8C,
  },

  MT2: {
    marginTop: 2
  }
})
