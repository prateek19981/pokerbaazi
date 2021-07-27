import { StyleSheet, ViewStyle, TextStyle, ImageStyle, Dimensions } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@utils'

export const styles = StyleSheet.create({
  BaseContainer: {
    flex: 1,
    backgroundColor: colors.palette.grayF9,
    minHeight: Device.screenHeight / 2.3
  } as ViewStyle,

  FilterButtons: {
    paddingHorizontal: 20,
    marginTop: 10,
    marginBottom: 11
  } as ViewStyle,

  ListContentContainer: {
    marginTop: 10,
    paddingBottom: 20,
    paddingHorizontal: 16,
    flex: 1
  } as ViewStyle,

  ListContainer: {
    // flex: 1
    marginTop: 10,
    paddingBottom: 20,
    paddingHorizontal: 16,
  } as ViewStyle,

  HistoryContainer: {
    marginTop: 12,
    height: 94,
  } as ViewStyle,

  HistoryHeader: {
    flex: 1,
    flexDirection: 'row',
    paddingHorizontal: 9,
    alignItems: 'center',
    justifyContent: 'space-between',
    borderBottomWidth: 1,
    borderColor: colors.palette.greyEB,
  } as ViewStyle,

  DateText: {
    color: colors.palette.greyFC,
    fontSize: 10,
    lineHeight: 12,
  } as TextStyle,

  WeeklyBonusData: {
    flexDirection: 'row'
  } as ViewStyle,

  StatusHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  } as ViewStyle,

  StatusToText: {
    fontFamily: fonts.regular,
    fontSize: 10,
    lineHeight: 12,
    marginRight: 3,
  } as TextStyle,

  ReferenceId: {
    fontFamily: fonts.regular,
    fontSize: 10,
    color: colors.palette.grey9E
  } as TextStyle,

  MemberShipStatusCardContainer: {
    width: 55,
    height: 20,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 2,
    borderWidth: 1,
  } as ViewStyle,

  MemberShipStatusCardImage: {
    ...StyleSheet.absoluteFillObject,
    width: '100%',
    height: '100%'
  } as ViewStyle,

  StatusText: {
    fontFamily: fonts.medium,
    fontSize: 10,
    lineHeight: 13,
    paddingLeft: 2,
  } as TextStyle,

  HistoryBody: {
    flex: 1.5,
    flexDirection: 'column',
    backgroundColor: colors.palette.white,
    overflow: 'hidden',
    borderRadius: 8
  } as ViewStyle,

  HistoryBodyContainer: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 9
  } as ViewStyle,

  ConsumedRewardPointsContainer: {
    flexDirection: 'row',
    alignItems: 'center'
  } as ViewStyle,

  ConsumedRewardPoints: {
    marginRight: 4,
    fontFamily: fonts.medium,
    fontSize: 12,
    lineHeight: 14,
    color: colors.palette.blackFF
  } as TextStyle,

  DiamondIcon: {
    width: 14,
    height: 11,
  } as ImageStyle,

  BalanceType: {
    fontFamily: fonts.regular,
    fontSize: 10,
    lineHeight: 12,
    color: colors.palette.grey9E
  } as TextStyle,

  DescriptionText1: {
    fontFamily: fonts.regular,
    color: colors.palette.blackFF,
    fontSize: 12,
    lineHeight: 14,
  } as TextStyle,

  RightComponent: {
    alignItems: 'flex-end'
  } as ViewStyle,

  RewardsPointsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 21,
    width: 64,
    height: 25,
    backgroundColor: colors.palette.blueEB,
  } as ViewStyle,

  ClaimBenefitsIcon: {
    width: 17,
    height: 17
  } as ImageStyle,

  DescriptionText2: {
    marginLeft: 4,
    fontFamily: fonts.bold,
    color: colors.palette.blackFF,
    fontSize: 12,
    lineHeight: 14,
  } as TextStyle,

  ProductConsumed: {
    fontFamily: fonts.medium,
    fontSize: 12,
    lineHeight: 14,
    color: colors.palette.blue04
  } as TextStyle,

  ActivityIndicator: {
    marginVertical: 20,
  } as ViewStyle,

})
