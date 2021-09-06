import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@utils'

export const styles = StyleSheet.create({
  Container: {
    flex: 1,
    borderRadius: 8,
    paddingBottom: 6
  } as ViewStyle,

  LoaderContainer: {
    flex: 1,
    height: Device.screenHeight - (Device.screenHeight / 1.5)
  } as ViewStyle,

  PlaceholderGameTypeBadge: {
    width: 75,
    height: 20,
    minWidth: 64,
    position: 'absolute',
    top: -9,
    left: 16,
    borderRadius: 2,
  } as ViewStyle,

  GameTypeBadgeBack: {
    position: 'absolute',
    width: 'auto',
    height: 'auto',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
  } as ViewStyle,

  GameTypeBadge: {
    minWidth: 64,
    minHeight: 20,
    position: 'absolute',
    top: 2,
    left: 28,
    borderRadius: 2,
    overflow: 'hidden',
    elevation: 1000,
  } as ViewStyle,

  CardView: {
    flex: 1,
    marginHorizontal: 16,
    marginVertical: 6,
    paddingVertical: 4,
  } as ViewStyle,

  FTDText: {
    fontSize: 16,
    fontFamily: fonts.medium,
    lineHeight: 23,
  } as TextStyle,

  AnimationContainer: {
    marginHorizontal: 27,
  } as ViewStyle,

  ContentContainer: {
    flex: 1,
    paddingVertical: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
  } as ViewStyle,

  TopContent: {
    flex: 1,
  } as ViewStyle,

  MiddleContent: {
    flex: 1,
  } as ViewStyle,

  BottomContent: {
    width: 80,
  } as ViewStyle,

  GameTypeBadgeText: {
    lineHeight: 19,
    textAlign: 'center',
    color: colors.palette.white,
    fontSize: 10,
    fontFamily: fonts.medium,
  } as TextStyle,

  PlaceholderContent: {
    width: 50,
    height: 20,
  } as ViewStyle,

  ContentIcon: {
    position: 'absolute',
    top: 8,
    left: 0,
    opacity: 0.9,
    width: 16,
    height: 16,
  } as ImageStyle,

  ContentValue: {
    fontSize: 16,
    textAlign: 'left',
    fontFamily: fonts.medium,
    color: colors.palette.black27,
  } as TextStyle,

  ContentText: {
    fontSize: 10,
    fontFamily: fonts.regular,
    color: colors.palette.grey9E,
  } as TextStyle,

  AnimatedDetailsBox: {
    height: 64,
    width: Device.horizontalScale(80),
    borderWidth: 0.5,
    borderRadius: 4,
    borderColor: colors.palette.greyCC,
    justifyContent: 'center',
    alignItems: 'center',
  } as ViewStyle,

  FTDInfoText: {
    fontSize: 10,
    textAlign: 'center',
    lineHeight: 15,
  } as TextStyle,

  MB10: {
    marginBottom: 5,
  },

  TextPrimaryBlack: {
    fontSize: 14,
    color: colors.palette.black54,
    fontFamily: fonts.regular,
  } as TextStyle,

  EmptyList: {
    flex: 1,
    alignItems: 'center',
  } as ViewStyle,

  MoneyEarned: {
    marginRight: 5,
    height: 16,
    width: 16,
  } as ImageStyle,

  ShareButton: {
    marginRight: 20,
    height: 16,
    width: 16,
  } as ImageStyle,

  FriendReferralStage: {
    flexDirection: 'row',
    marginTop: 27,
  } as ViewStyle,

  AlignItemCenter: {
    alignItems: 'center',
  } as ViewStyle,

  Indicator: {
    height: 12,
    width: 12,
    borderRadius: 6
  } as ViewStyle,

  PendingStageIndicator: {
    backgroundColor: colors.palette.yellow42
  } as ViewStyle,

  StageReachedIndicator: {
    backgroundColor: colors.palette.green22,
  } as ViewStyle,

  MissedStageIndicator: {
    backgroundColor: colors.palette.black40
  } as ViewStyle,

  LineIndicator: {
    height: 40,
    width: 2,
    backgroundColor: colors.palette.green22
  } as ViewStyle,

  ActiveIndicator: {
    backgroundColor: colors.palette.red49
  } as ViewStyle,

  AnimatedActiveIndicatorView: {
    zIndex: 1
  } as ViewStyle,

  AnimatedActiveIndicator: {
    opacity: 0.3,
    position: 'absolute',
  } as ViewStyle,

  InactiveLineIndicator: {
    height: 40,
    width: 2,
    backgroundColor: colors.palette.greyF2
  } as ViewStyle,

  CurrentLineIndicator: {
    height: 55
  } as ViewStyle,

  InactiveIndicator: {
    borderColor: colors.palette.greyF2,
    borderWidth: 1
  } as ViewStyle,

  FriendReferralInfoBlock: {
    marginLeft: 11
  } as ViewStyle,

  FriendReferralInactiveStage: {
    height: 52
  } as ViewStyle,

  FriendReferralActiveStage: {
    height: 67
  } as ViewStyle,

  FriendReferralInfoHeading: {
    fontSize: 12,
    fontFamily: fonts.medium
  } as TextStyle,

  RowCentered: {
    flexDirection: 'row',
    alignItems: 'center'
  } as ViewStyle,

  FriendReferralActiveInfoHeading: {
    fontSize: 12,
    fontFamily: fonts.medium,
    color: colors.palette.red49
  } as TextStyle,

  FriendReferralActiveInfoText: {
    fontSize: 12,
    color: colors.palette.red49
  } as TextStyle,

  FriendReferralCompletedText: {
    color: colors.palette.black
  } as TextStyle,

  NudgeButtonContainer: {
    height: '100%',
    width: 25,
    justifyContent: "center",
    marginRight: 10
  },

  NudgeButton: {
    backgroundColor: colors.palette.green22,
    justifyContent: 'center',
    alignItems: 'center',
    height: 21,
    width: 72,
    borderRadius: 2,
    marginTop: 3
  },

  NudgeButtonText: {
    fontSize: 12,
    color: colors.palette.white
  } as TextStyle,

  FriendReferralInactiveInfoHeading: {
    fontSize: 12,
    fontFamily: fonts.medium,
    color: colors.palette.grey9A
  } as TextStyle,

  FriendReferralInactiveInfoText: {
    fontSize: 12,
    color: colors.palette.grey9A
  } as TextStyle,

  FriendReferralCompletedInfoHeading: {
    color: colors.palette.black
  },

  NoOfDaysText: {
    fontSize: 10,
    color: colors.palette.red49
  },

  PANMissedText: {
    fontSize: 10,
    color: colors.palette.grey9A
  },

  FilterView: {
    marginTop: 15,
    marginBottom: 12,
    marginLeft: 17
  },

  MV50: {
    marginVertical: 50
  },

  MV10: {
    marginVertical: 15
  },

  FriendsInvitedSubText: {
    fontSize: 10,
    color: colors.palette.grey9A
  }

})
