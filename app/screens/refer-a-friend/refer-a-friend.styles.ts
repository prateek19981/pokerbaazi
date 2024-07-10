import { ImageStyle, StyleSheet, ViewStyle, TextStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@baazi-games/rn-utils-device'

export const styles = StyleSheet.create({

  EmptyListText: {
    fontSize: 16,
    fontFamily: fonts.medium,
    color: colors.palette.black00,
    letterSpacing: -0.304,
    marginTop: 16,
    justifyContent: 'center',
  } as TextStyle,

  BackToHomeButton: {
    width: Device.screenWidth - 32,
    alignItems: 'center',
    position: 'absolute',
    backgroundColor: colors.palette.blue04,
    bottom: 16 | Device.insetBottom,
  } as ViewStyle,

  EmptyListContainer: {
    flexGrow: 1,
    paddingBottom: 0
  } as ViewStyle,

  EmptyListImage: {
    width: 167,
    height: 120,
    marginVertical: 0
  } as ImageStyle,

  Container: {
    flex: 1,
    backgroundColor: colors.palette.white,
  } as ViewStyle,

  BottomPaddingFooter:{
    marginBottom: Device.isAndroid ? 55 : 45
  } as ViewStyle,

  NoBottomPaddingFooter:{
    marginBottom:0
  } as ViewStyle,

  HeaderAndSlabContainer: {
    backgroundColor: colors.palette.blueF4,
    paddingBottom: 16,
    borderRadius: 16,
  },

  TitleStyle: {
    fontFamily: fonts.bold,
    fontSize: 20,
    lineHeight: 24,
    color: colors.palette.blue04,
  },

  ActiveCount: {
    fontFamily: fonts.medium,
    fontSize: 20,
    lineHeight: 24,
    color: colors.palette.blue04,
  },

  ActiveReferralTitleAndImageContainer: {
    marginTop: 24,
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
  },

  ActiveReferralTitleContainer: {
    flex: 1,
    paddingLeft: 16,
  },

  ListContainer: {
    flex: 1,
  },
  ListContenContainer: {
    paddingBottom: 80,
  },

  FilterContainer: {
    flexDirection: 'row',
    padding: 16,
    paddingTop: 0,
  },
  SelectedFilterContainer: {
    marginRight: 8,
    height: 32,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 12,
    borderWidth: 1,
    borderRadius: 8,
    borderColor: colors.palette.blueC67,
    backgroundColor: colors.palette.blue2SK,
  },
  SelectedFilterText: {
    fontFamily: fonts.medium,
    fontSize: 12,
    lineHeight: 16,
    color: colors.palette.blueC67,
  },
  DefaultFilterContainer: {
    marginRight: 8,
    height: 32,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 12,
    borderWidth: 1,
    borderRadius: 8,
    borderColor: colors.palette.greyBDB,
    backgroundColor: colors.palette.white,
  },
  DefaultFilterText: {
    fontFamily: fonts.medium,
    fontSize: 12,
    lineHeight: 16,
    color: colors.palette.greyBDB,
  },

  TextBannerContainer: {
    backgroundColor: colors.palette.yellowFBA,
    marginHorizontal: 16,
    width: Device.windowWidth - 32,
    borderRadius: 8,
    marginBottom: 24,
  },

  TextBanner: {
    fontSize: 12,
    lineHeight: 16,
    fontFamily: fonts.medium,
    color: colors.palette.black80,
    paddingHorizontal: 16,
    paddingVertical: 8,
  },

  TopContainer: {},

  NameAndRewardValueContainer: {
    marginTop: 16,
    flexDirection: 'row',
    paddingHorizontal: 16,
    alignItems: 'center',
    alignSelf: 'stretch',
    justifyContent: 'space-between',
  },

  SignupAndRewardTextContainer: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    alignItems: 'center',
    alignSelf: 'stretch',
    justifyContent: 'space-between',
  },
  Name: {
    fontFamily: fonts.regular,
    fontSize: 14,
    lineHeight: 20,
    color: colors.palette.black212,
  },

  SignUpDate: {
    fontFamily: fonts.regular,
    fontSize: 9,
    lineHeight: 12,
    color: colors.palette.grey90,
  },

  WeeklyRewardValue: {
    fontFamily: fonts.semibold,
    fontSize: 16,
    lineHeight: 24,
    color: colors.palette.green0F,
  },

  WeeklyRewardText: {
    fontFamily: fonts.regular,
    fontSize: 9,
    lineHeight: 12,
    color: colors.palette.black80,
  },
  DashInDoubleDecker: {
    marginTop: 16,
    alignItems: 'center',
    width: '100%',
    paddingHorizontal: 16,
  },

  BottomContainer: {
    alignSelf: 'stretch',
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
  },

  TotalEarningDetailsContainer: {
    flex: 1,
    flexDirection: 'row',
  },
  TotalEarningContainer: {
    marginLeft: 16,
  },
  TotalEarningValue: {
    fontFamily: fonts.medium,
    fontSize: 14,
    color: colors.palette.black80,
  },
  TotalEarningTextContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  TotalEarningText: {
    fontFamily: fonts.regular,
    fontSize: 9,
    lineHeight: 11,
    color: colors.palette.grey646,
    marginRight: 2,
  },
  RemindContainer: {
    flexDirection: 'row',
    height: 32,
    alignItems: 'center',
    paddingHorizontal: 16,
    borderRadius: 8,
    marginLeft: 16,
    backgroundColor: colors.palette.green22,
  },
  RemindText: {
    marginLeft: 4,
    fontFamily: fonts.medium,
    fontSize: 12,
    lineHeight: 24,
    color: colors.palette.white,
  },
  ShareContainer: {
    borderWidth: 1,
    borderRadius: 8,
    borderColor: colors.palette.blue04,
    justifyContent: 'center',
    alignItems: 'center',
    height: 32,
    width: 32,
    marginLeft: 16,
  },

  ActiveCardTopContainer: {
    width: '100%',
    justifyContent: 'center',
    alignItems: 'flex-start',
    height: 32,
  },
  LastActiveTimeContainer: {
    marginLeft: 16,
    height: 16,
    backgroundColor: colors.palette.whiteT56,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 4,
    borderRadius: 4,
  },
  ClockImage: {
    marginRight: 4,
  },
  LastActiveTimeStyle: {
    fontFamily: fonts.regular,
    fontSize: 9,
    color: colors.palette.black80,
  },
  LastActiveGreenValue: {
    fontFamily: fonts.bold,
    fontSize: 9,
    color: colors.palette.green22,
  },
  LastActiveRedValue: {
    fontFamily: fonts.bold,
    fontSize: 9,
    color: colors.palette.redF27,
  },
  ActiveCardCustomStyle: {
    backgroundColor: colors.palette.greyF2,
    width: Device.windowWidth - 32,
    alignSelf: 'center',
    marginBottom: 16,
  },

  ExpiredReffralCard: {
    marginHorizontal: 16,
    marginBottom: 16,
    borderColor: colors.palette.greyE9E,
    backgroundColor: colors.palette.white,
    borderWidth: 1,
    paddingBottom: 16,
    borderRadius: 16,
  },

  FadeBackground: {
    width: Device.windowWidth,
    backgroundColor: colors.palette.greyF2,
  },

  WeeklyRewardValueFaded: {
    fontFamily: fonts.semibold,
    fontSize: 16,
    lineHeight: 24,
    color: colors.palette.grey646,
  },

  WeeklyRewardTextFaded: {
    fontFamily: fonts.regular,
    fontSize: 9,
    lineHeight: 12,
    color: colors.palette.black80,
  },

  ExpiredReferralTitleAndImageContainer: {
    marginTop: 24,
    paddingTop: 24,
    borderTopRightRadius: 16,
    borderTopLeftRadius: 16,
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    backgroundColor: colors.palette.greyF2,
  },

  ExpiredTitleStyle: {
    fontFamily: fonts.bold,
    fontSize: 20,
    lineHeight: 24,
    color: colors.palette.black212,
  },

  ExpiredCount: {
    fontFamily: fonts.medium,
    fontSize: 20,
    lineHeight: 24,
    color: colors.palette.black212,
  },

  ToolTipContent: {
    fontSize: 11,
    color: colors.palette.white,
    letterSpacing: 0.4,
  },

  DropDownContainer: {
    shadowColor: colors.palette.shadowColor,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 4.5,
    borderRadius: 8,
  },

  ToolTipIconContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 4,
    marginTop: 2,
  },
})
