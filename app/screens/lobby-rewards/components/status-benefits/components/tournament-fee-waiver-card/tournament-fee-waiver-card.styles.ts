import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'

export const styles = StyleSheet.create({

  TournamentCardContainer: {
    // marginBottom: 18,
  } as ViewStyle,

  TournamentHeadingContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 5,
  } as ViewStyle,

  TournamentFeeText1: {
    fontFamily: fonts.semibold,
    fontSize: 14,
    lineHeight: 17,
    color: colors.palette.blackFF,
  } as TextStyle,

  TournamentFeeStatusInfo: {
    fontSize: 13,
    fontFamily: fonts.regular,
    color: colors.palette.black5F,
    lineHeight: 15,
  } as TextStyle,

  TournamentFeeInfoContainer: {
    borderRadius: 4,
    backgroundColor: colors.palette.white,
    marginTop: 14,
    marginBottom: 10
  } as ViewStyle,

  TournamentFeeAlertTextContainer: {
    backgroundColor: colors.palette.greenBB,
    borderRadius: 4,
    flexDirection: 'row',
    marginHorizontal: 14,
    paddingVertical: 6,
    marginTop: 14,
    zIndex: 1,
    alignItems: 'center',
    flex: 1
  } as ViewStyle,

  TournamentFeeAlert: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.palette.white,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 6,
    flex: 0.1
  } as ViewStyle,

  TournamentFeeAlertText: {
    alignItems: 'center',
    marginLeft: 22,
    flexDirection: 'row',
    flex: 0.9
  } as ViewStyle,

  TournamentFeeAlertText1: {
    fontFamily: fonts.regular,
    fontSize: 12,
    color: colors.palette.green04,
  } as TextStyle,

  TournamentFeeAlertText2: {
    fontFamily: fonts.medium,
    fontSize: 12,
    color: colors.palette.green04,
  } as TextStyle,

  TournamentFeeDetailsContainer: {
    paddingHorizontal: 14,
    paddingTop: 16,
    paddingBottom: 10,
  } as ViewStyle,

  TournamentFeeHeading: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle,

  TournamentFeeHeadingText1: {
    fontFamily: fonts.bold,
    fontSize: 13,
    lineHeight: 15,
    color: colors.palette.redF4,
    textTransform: 'uppercase'
  } as TextStyle,

  TournamentFeeHeadingText2: {
    fontFamily: fonts.regular,
    fontSize: 13,
    lineHeight: 15,
    color: colors.palette.blackFF,
    textTransform: 'uppercase'
  } as TextStyle,

  TournamentFeeDetails: {
    marginTop: 11,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    // marginHorizontal: 14,
  } as ViewStyle,

  TournamentFeeDetailOpacity: {
    opacity: 0.5
  },

  TournamentFeeDetail: {
    width: 74,
    height: 74,
    borderRadius: 40,
    alignItems: 'center',
    justifyContent: 'center',
  } as ViewStyle,

  TournamentFeeDetailIcon: {
    width: 80,
    height: 80,
  } as ImageStyle,

  TournamentFeeDetailLockIconContainer: {
    ...StyleSheet.absoluteFillObject,
    alignItems: 'center',
    justifyContent: 'center'
  } as ViewStyle,

  TournamentFeeDetailLockIcon: {
    width: 31,
    height: 41
  } as ImageStyle,

  TournamentViewAllContainer: {
    alignItems: 'flex-end'
  } as ViewStyle,

  TournamentViewAllText: {
    fontFamily: fonts.medium,
    fontSize: 12,
    color: colors.palette.blue04,
    marginTop: 9
  } as TextStyle,

  TournamentFeeOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: colors.palette.white,
    opacity: 0.6,
  } as ViewStyle,

})
