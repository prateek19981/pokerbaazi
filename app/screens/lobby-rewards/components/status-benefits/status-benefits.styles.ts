import { Dimensions, ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '../../../../utils/device'

export const tinyCarousel = {
  width: 288,
  height: 136,
  marginTop: 17,
}

export const mainCarousel = {
  width: Device.screenWidth,
  itemWidth: Device.screenWidth * 0.83,
}

const width = Dimensions.get('window').width

export const styles = StyleSheet.create({
  TopContainer: {
    flex: 1,
  } as ViewStyle,

  Container: {
    flex: 1,
    paddingLeft: 16,
    paddingTop: 18
  } as ViewStyle,

  MemberShipStatus: {
    fontSize: 14,
    fontFamily: fonts.medium,
    color: colors.palette.black5F,
    lineHeight: 16
  } as TextStyle,

  StarBalanceContainer: {
    flexDirection: 'row',
    marginTop: 16
  } as ViewStyle,

  StarBalanceLabel: {
    fontSize: 12,
    fontFamily: fonts.regular,
    lineHeight: 14,
    color: colors.palette.black00
  } as TextStyle,

  StarBalanceValueContainer: {
    flexDirection: 'row',
    marginLeft: 17
  } as ViewStyle,

  StarBalanceValue: {
    fontSize: 12,
    fontFamily: fonts.regular,
    lineHeight: 14,
    color: colors.palette.blue67,
    marginLeft: 4
  } as TextStyle,

  MemberShipStatusCardContainer: {
    marginTop: 27,
    marginBottom: 23,
    borderRadius: 16,
    width: 231,
    backgroundColor: colors.palette.black1A
  } as ViewStyle,

  MemberShipStatusCard: {
    flex: 1,
    flexDirection: 'row',
    paddingLeft: 15,
    marginTop: 22,
    marginBottom: 18
  } as ViewStyle,

  MemberShipStatusCardText: {
    // paddingBottom: 18
  } as ViewStyle,

  UserNameContainer: {
    borderBottomWidth: 2,
    borderBottomColor: colors.palette.grey79,
    marginVertical: 14,
  } as ViewStyle,

  UserName: {
    fontSize: 18,
    fontFamily: fonts.medium,
    lineHeight: 21,
    color: colors.palette.white
  } as TextStyle,

  UserMemberShipStatusText: {
    fontSize: 18,
    fontFamily: fonts.medium,
    lineHeight: 21,
    color: colors.palette.grey5D
  } as TextStyle,

  HorizontalLine: {
    color: colors.palette.grey79,
    height: 1,
    flex: 1
  } as ViewStyle,

  BaaziRewardsText: {
    fontSize: 14,
    fontFamily: fonts.medium,
    lineHeight: 16,
    color: colors.palette.grey88
  } as TextStyle,

  MemberShipStatusCardImage: {
    flex: 1
  } as ViewStyle,

  MemberShipStatusExpiry: {
    fontSize: 14,
    fontFamily: fonts.medium,
    lineHeight: 16,
    color: colors.palette.black00
  } as TextStyle,

  MemberShipStatusMaintainText: {
    fontSize: 12,
    fontFamily: fonts.regular,
    lineHeight: 14,
    color: colors.palette.black5F,
    marginTop: 8,
    marginBottom: 18
  } as TextStyle,

  MemberShipStatusMaintainTextValue: {
    fontSize: 14,
    fontFamily: fonts.medium,
    lineHeight: 16,
    color: colors.palette.black00
  } as TextStyle,

  EarnStatusContainer: {
    flexDirection: 'row',
    alignItems: 'center'
  } as ViewStyle,

  EarnStatusText: {
    color: colors.palette.grey77,
    fontFamily: fonts.regular,
    fontSize: 12,
    lineHeight: 14,
    marginLeft: 7
  } as TextStyle,

  BenefitsButtonTitle: {
    fontSize: 12,
    lineHeight: 14,
    fontFamily: fonts.regular,
    color: colors.palette.blue67
  } as TextStyle,

  BenefitsButton: {
    borderRadius: 16,
    borderColor: colors.palette.blue67,
    borderWidth: 1,
    backgroundColor: colors.palette.greyF2,
  } as ViewStyle,

  BenefitsButtonContainer: {
    marginLeft: 16,
    marginTop: 26,
    marginBottom: 63,
    width: 220,
  } as ViewStyle,

  Separator: {
    height: 1,
    backgroundColor: colors.palette.greyC3
  } as ViewStyle,

  MemberShipBenefitsContainer: {
    paddingLeft: 16,
  } as ViewStyle,

  MemberShipBenefits: {
    fontSize: 18,
    fontFamily: fonts.medium,
    lineHeight: 21,
    color: colors.palette.black00,
    marginTop: 21,
    marginBottom: 23,
  } as TextStyle,

  MemberShipBenefitsWeeklyTargetContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 35
  } as ViewStyle,

  MemberShipBenefitsWeeklyTargetText: {
    fontSize: 14,
    lineHeight: 16,
    fontFamily: fonts.bold,
    color: colors.palette.black5F,
    marginRight: 8,
  } as TextStyle,

  MemberShipBenefitsEarnEveryRake: {
    fontSize: 14,
    lineHeight: 16,
    fontFamily: fonts.regular,
    color: colors.palette.black00,
    marginTop: 8,
    marginBottom: 24
  } as TextStyle,

  MemberShipBenefitsProgressContainer: {
    marginTop: 24,
    marginBottom: 52,
    width: 242,
    backgroundColor: colors.palette.greyF2,
    height: 69
  } as ViewStyle,

  MemberShipBenefitsProgress: {
    height: 12,
    borderWidth: 1,
    borderRadius: 100
  } as ViewStyle,

  MemberShipBenefitsProgressPointerTextContainer: {
    width: 242,
    height: 30
  } as ViewStyle,

  MemberShipBenefitsProgressTextContainer: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 11
  } as ViewStyle,

  ProgressPointerPosition: {
    position: 'absolute',
  } as ViewStyle,

  MemberShipBenefitsProgressText: {
    fontSize: 14,
    lineHeight: 16,
    fontFamily: fonts.medium,
    color: colors.palette.orange2C
  } as TextStyle,

  ProgressBarArrow: {
    borderWidth: 8,
    width: 12,
    borderTopColor: colors.palette.black00,
    borderRightColor: colors.palette.transparent,
    borderBottomColor: colors.palette.transparent,
    borderLeftColor: colors.palette.transparent,
    marginTop: 4,
    marginBottom: -4
  } as ViewStyle,

  BaaziRewardStoreContainer: {
    // paddingLeft: 16,
  } as ViewStyle,

  BaaziRewardsStore: {
    paddingLeft: 16,
    fontFamily: fonts.medium,
    fontSize: 14,
    lineHeight: 16,
    color: colors.palette.black5F
  } as TextStyle,

  BaaziRewardsStorePrize: {
    paddingLeft: 16,
    fontFamily: fonts.regular,
    fontSize: 14,
    lineHeight: 16,
    color: colors.palette.black00,
    marginTop: 10
  } as TextStyle,

  PowerUPSContainer: {
    paddingLeft: 16
  } as ViewStyle,

  PowerUPSContent: {
    fontFamily: fonts.medium,
    fontSize: 14,
    lineHeight: 16,
    color: colors.palette.black5F
  } as TextStyle,

  PowerUPSPrize: {
    fontFamily: fonts.regular,
    fontSize: 14,
    lineHeight: 16,
    color: colors.palette.black00,
    marginTop: 10
  } as TextStyle,

  PowerUPSBGImageContainer: {
    width: 344,
    height: 152,
    marginBottom: 64,
    marginTop: 21,
  } as ViewStyle,

  PowerUPSBGImage: {
    width: '100%',
    height: '100%',
    position: 'absolute',
  } as ImageStyle,

  CardViewGradient: {
    width: '100%',
    height: '100%',
    position: 'absolute',
    zIndex: 200
  } as ViewStyle,

  PowerUPSCardContainer: {
    flexDirection: 'row',
    position: 'absolute'
  } as ViewStyle,

  PowerUPSCardProgressButtonContainer: {
    marginTop: 12,
    marginBottom: 25,
    justifyContent: 'space-between',
    alignItems: 'center'
  } as ViewStyle,

  PowerUPSCardProgressContainer: {
    flexDirection: 'row',
  } as ViewStyle,

  PowerUPSProgressLeftBorder: {
    borderTopLeftRadius: 15,
    borderBottomLeftRadius: 15,
  } as ViewStyle,

  PowerUPSProgressRightBorder: {
    borderTopRightRadius: 15,
    borderBottomRightRadius: 15,
  } as ViewStyle,

  PowerUPSProgressBar: {
    width: 25,
    height: 4,
    marginRight: 2,
  } as ViewStyle,

  PowerUPSButtonContainer: {
    marginTop: 26,
    marginBottom: 63,
  } as ViewStyle,

  PowerUPSButtonText: {
    fontSize: 12,
    lineHeight: 14,
    fontFamily: fonts.regular,
    color: colors.palette.blue67
  } as TextStyle,

  PowerUPSButton: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    borderRadius: 16,
    width: 158,
    height: 30,
    borderColor: colors.palette.blue67,
    borderWidth: 1,
    backgroundColor: colors.palette.greyF2,
  } as ViewStyle,
})
