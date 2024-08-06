import { StyleSheet } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@utils'

export const styles = StyleSheet.create({
  NameAndRewardValueContainer: {
    marginTop: 16,
    flexDirection: 'row',
    paddingHorizontal: 16,
    alignItems: 'center',
    alignSelf: 'stretch',
    justifyContent: 'space-between'
  },

  SignupAndRewardTextContainer: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    alignItems: 'center',
    alignSelf: 'stretch',
    justifyContent: 'space-between'
  },
  Name: {
    fontFamily: fonts.regular,
    fontSize: 14,
    lineHeight: 20,
    color: colors.palette.black212
  },

  SignUpDate: {
    fontFamily: fonts.regular,
    fontSize: 9,
    lineHeight: 12,
    color: colors.palette.grey90
  },

  WeeklyRewardValue: {
    fontFamily: fonts.semibold,
    fontSize: 16,
    lineHeight: 24,
    color: colors.palette.green0F
  },

  WeeklyRewardText: {
    fontFamily: fonts.regular,
    fontSize: 9,
    lineHeight: 12,
    color: colors.palette.black80
  },
  DashInDoubleDecker: {
    marginTop: 16,
    alignItems: 'center',
    width: '100%',
    paddingHorizontal: 16
  },

  BottomContainer: {
    alignSelf: 'stretch',
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center'
  },

  InactivityReasonContainer: {
    alignSelf: 'stretch',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 16,
    paddingVertical: 8,
    marginHorizontal: 16,
    marginBottom: 16,
    borderRadius: 24,
    backgroundColor: colors.palette.yellowF27
  },

  InactivityReasonText: {
    fontFamily: fonts.regular,
    fontSize: 10,
    lineHeight: 12,
    textAlign: 'center',
    color: colors.palette.grey373
  },

  TotalEarningDetailsContainer: {
    flex: 1,
    flexDirection: 'row'
  },
  TotalEarningContainer: {
    marginLeft: 16
  },
  TotalEarningValue: {
    fontFamily: fonts.medium,
    fontSize: 14,
    color: colors.palette.black80
  },
  TotalEarningTextContainer: {
    flexDirection: 'row',
    alignItems: 'center'
  },
  TotalEarningText: {
    fontFamily: fonts.regular,
    fontSize: 9,
    lineHeight: 11,
    color: colors.palette.grey646,
    marginRight: 2
  },
  RemindContainer: {
    flexDirection: 'row',
    height: 32,
    alignItems: 'center',
    paddingHorizontal: 16,
    borderRadius: 8,
    marginLeft: 16,
    backgroundColor: colors.palette.green0F
  },
  RemindText: {
    marginLeft: 4,
    fontFamily: fonts.medium,
    fontSize: 12,
    lineHeight: 24,
    color: colors.palette.white
  },
  ShareContainer: {
    borderWidth: 1,
    borderRadius: 8,
    borderColor: colors.palette.blue04,
    justifyContent: 'center',
    alignItems: 'center',
    height: 32,
    width: 32,
    marginLeft: 16
  },

  ActiveCardTopContainer: {
    width: '100%',
    justifyContent: 'center',
    alignItems: 'flex-start',
    height: 32
  },
  LastActiveTimeContainer: {
    marginLeft: 16,
    height: 16,
    backgroundColor: colors.palette.whiteT56,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 4,
    borderRadius: 4
  },
  ClockImage: {
    marginRight: 4
  },
  LastActiveTimeStyle: {
    fontFamily: fonts.regular,
    fontSize: 9,
    color: colors.palette.black80
  },
  LastActiveGreenValue: {
    fontFamily: fonts.bold,
    fontSize: 9,
    color: colors.palette.green22
  },
  LastActiveRedValue: {
    fontFamily: fonts.bold,
    fontSize: 9,
    color: colors.palette.redF27
  },
  ActiveCardCustomStyle: {
    backgroundColor: colors.palette.greyF2,
    width: Device.windowWidth - 32,
    alignSelf: 'center',
    marginTop: 16
  },
  ActiveCardCustomPaddingStyle: {
    backgroundColor: colors.palette.greyF2,
    width: Device.windowWidth - 32,
    alignSelf: 'center',
    marginTop: 16,
    marginBottom: 16
  },
  DropDownContainer: {
    shadowColor: colors.palette.shadowColor,
    shadowOffset: {
      width: 0,
      height: 2
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 4.5,
    borderRadius: 8
  },

  ToolTipContent: {
    fontSize: 11,
    color: colors.palette.white,
    letterSpacing: 0.4
  },

  PermissionContainer: {
    marginBottom: -6,
    alignItems: 'center'
  },

  PermissionImage: {
    height: 96,
    width: 96
  },

  PermissionTitle: {
    marginTop: 8,
    fontFamily: fonts.medium,
    fontSize: 16,
    lineHeight: 24,
    textAlign: 'center'
  },

  PermissionDescription: {
    marginTop: 4,
    fontFamily: fonts.regular,
    fontSize: 14,
    lineHeight: 21,
    textAlign: 'center'
  },

  AllowButton: {
    backgroundColor: colors.palette.blue04,
    maxWidth: 156
  },

  DontAllowButton: {
    backgroundColor: colors.palette.white,
    borderColor: colors.palette.blue04,
    borderWidth: 1,
    marginRight: 16
  },

  DontAllowText: {
    color: colors.palette.blue04,
    fontSize: 16
  }
})
