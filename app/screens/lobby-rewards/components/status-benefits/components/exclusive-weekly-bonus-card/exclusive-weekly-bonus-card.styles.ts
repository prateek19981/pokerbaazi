import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'

export const styles = StyleSheet.create({
  RowCenter: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  } as ViewStyle,

  WeeklyBonusCardContainer: {
    marginBottom: 18,
  } as ViewStyle,

  WeeklyBonusHeadingContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 5,
  } as ViewStyle,

  WeeklyBonusText1: {
    fontFamily: fonts.semibold,
    fontSize: 14,
    lineHeight: 17,
    color: colors.palette.blackFF,
  } as TextStyle,

  WeeklyBonusClaimedInfo: {
    width: 136,
    height: 16,
    borderRadius: 2,
    borderWidth: 0.5,
    borderColor: colors.palette.blue0C,
    justifyContent: 'center',
    alignItems: 'center',
  } as ViewStyle,

  WeeklyBonusText2: {
    fontFamily: fonts.regular,
    fontSize: 10,
    lineHeight: 11,
    color: colors.palette.blue0C,
  } as TextStyle,

  WeeklyBonusClaimedInfoOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: colors.palette.blueE8,
    opacity: 0.6,
  } as ViewStyle,

  WeeklyBonusStatusInfo: {
    fontSize: 13,
    fontFamily: fonts.regular,
    color: colors.palette.black5F,
    lineHeight: 15,
  } as TextStyle,

  WeeklyBonusInfoContainer: {
    borderRadius: 4,
    backgroundColor: colors.palette.greenDF,
  } as ViewStyle,

  WeeklyBonusAlertTextContainer: {
    backgroundColor: colors.palette.greenBB,
    borderRadius: 4,
    flexDirection: 'row',
    marginHorizontal: 14,
    paddingVertical: 6,
    marginTop: 14,
    zIndex: 1
  } as ViewStyle,

  WeeklyBonusAlert: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.palette.white,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 6,
  } as ViewStyle,

  WeeklyBonusAlertText: {
    alignItems: 'center',
    marginLeft: 22,
    flexDirection: 'row',
  } as ViewStyle,

  WeeklyBonusAlertText1: {
    fontFamily: fonts.regular,
    fontSize: 12,
    color: colors.palette.green04,
  } as TextStyle,

  WeeklyBonusAlertText2: {
    fontFamily: fonts.medium,
    fontSize: 12,
    color: colors.palette.green04,
  } as TextStyle,

  WeeklyCommissionEarnedText: {
    fontSize: 18,
    fontFamily: fonts.bold,
    marginHorizontal: 5
  } as TextStyle,

  WeeklyCommissionEarnedTextContainer: {
    justifyContent: 'flex-end',
  } as ViewStyle,

  WeeklyBonusWithdrawContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingRight: 14,
    paddingTop: 16,
    paddingBottom: 25,
  } as ViewStyle,

  ExclusiveWeeklyBonusImageContainer: {
    width: 122,
    height: 127,
  } as ViewStyle,

  ExclusiveWeeklyBonusImage: {
    width: '100%',
    height: '100%',
  } as ImageStyle,

  ExclusiveWeeklyBonusLockImageContainer: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'center',
    alignItems: 'center',
  } as ViewStyle,

  WeeklyBonusWithdrawClaimContainer: {
    alignItems: 'center',
  } as ViewStyle,

  ClaimBenefitsIconContainer: {
    backgroundColor: colors.palette.white,
    width: 50,
    height: 50,
    borderRadius: 25,
    marginBottom: 7,
    alignItems: 'center',
    justifyContent: 'center'
  } as ViewStyle,

  ClaimBenefitsTopIconContainer: {
    justifyContent: 'center',
    flexDirection: 'row',
    marginBottom: 5
  } as ViewStyle,

  ClaimTopHeader: {
    justifyContent: 'center',
    alignItems: 'center',
    flex: 0.9,
    flexDirection: 'column'
  } as ViewStyle,

  ClaimBenefitsIcon: {
    width: 25,
    height: 25
  } as ImageStyle,

  ClaimBenefitsText1: {
    fontFamily: fonts.regular,
    fontSize: 11,
    color: colors.palette.blackFF,
  } as TextStyle,

  ClaimBenefitsText2: {
    fontFamily: fonts.medium,
    fontSize: 11,
    color: colors.palette.blackFF,
  } as TextStyle,

  WithDrawText1: {
    fontFamily: fonts.regular,
    fontSize: 11,
    color: colors.palette.blackFF,
  } as TextStyle,

  WithDrawText2: {
    fontFamily: fonts.medium,
    fontSize: 11,
    color: colors.palette.blackFF,
  } as TextStyle,

  WithdrawButtonTitle: {
    fontSize: 13,
    lineHeight: 15,
    fontFamily: fonts.medium,
  } as TextStyle,

  WithdrawButton: {
    borderRadius: 32,
    borderColor: colors.palette.blue67,
    borderWidth: 1,
    backgroundColor: colors.palette.blue04,
    paddingVertical: 10,
    marginTop: 7,
    width: 162,
  } as ViewStyle,

  WithdrawButtonContainer: {
    marginTop: 7,
    width: 162,
  } as ViewStyle,

  WeeklyBonusOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: colors.palette.greenDF,
    opacity: 0.6,
    // zIndex: 1
  } as ViewStyle,

  WeeklyBonusContainer: {
    marginTop: 14
  } as ViewStyle
})
