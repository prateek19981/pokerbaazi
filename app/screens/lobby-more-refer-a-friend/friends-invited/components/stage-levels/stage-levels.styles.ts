import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'

export const makeStyles = (colors, isDark) => StyleSheet.create({
  FriendReferralInfoBlock: {
    marginLeft: 11,
  } as ViewStyle,

  FriendReferralInactiveStage: {
    height: 52
  } as ViewStyle,

  FriendReferralActiveStage: {
    height: 67
  } as ViewStyle,

  FriendReferralInfoHeading: {
    fontSize: 12,
    fontFamily: fonts.medium,
    color: isDark ? colors.palette.white : colors.palette.black00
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

  PANMissedText: {
    fontSize: 10,
    color: colors.palette.grey9A
  },

  FriendsInvitedSubText: {
    fontSize: 10,
    color: colors.palette.grey9A
  },

  ReferralCompletedText: {
    fontSize: 12,
    fontFamily: fonts.medium,
    color: colors.palette.black
  } as TextStyle,

  RenderCompleteStageEarnings: {
    fontSize: 10,
    color: colors.palette.black
  },

  MoneyImage: {
    width: 12,
    height: 12
  },

  Image: {
    height: 15,
    width: 15
  },
})
