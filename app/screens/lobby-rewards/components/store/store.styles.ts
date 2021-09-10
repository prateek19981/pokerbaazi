import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@utils'

export const styles = StyleSheet.create({
  Container: {
    flex: 1,
    backgroundColor: colors.palette.white,
    minHeight: Device.screenHeight / 2.3
  } as ViewStyle,

  RewardsHeadingContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 11,
    marginTop: 14,
    paddingHorizontal: 17,
  } as ViewStyle,

  RewardsText1: {
    fontFamily: fonts.semibold,
    fontSize: 14,
    lineHeight: 17,
    color: colors.palette.blackFF,
  } as TextStyle,

  RewardsText2: {
    fontSize: 13,
    fontFamily: fonts.regular,
    color: colors.palette.black5F,
    lineHeight: 15,
  } as TextStyle,

  RewardsPointsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 21,
    minWidth: 80,
    height: 34,
    paddingRight: 3,
    backgroundColor: colors.palette.blueEB,
  } as ViewStyle,

  DiamondIcon: {
    width: 22,
    height: 16,
    marginLeft: 14
  } as ImageStyle,

  RewardsPointsText: {
    marginLeft: 4,
    fontFamily: fonts.bold,
    fontSize: 16,
    lineHeight: 19,
    color: colors.palette.blue04,
  } as TextStyle,

  FilterButtons: {
    paddingHorizontal: 17,
    marginBottom: 7,
  } as ViewStyle,

  ListContentContainer: {
    flexGrow: 1,
    marginTop: 7,
    paddingHorizontal: 17,
  } as ViewStyle,

  ListContainer: {
    marginTop: 7,
    // paddingHorizontal: 17,
  } as ViewStyle,

  CardViewContainer: {
    height: 406,
    width: '100%',
    borderRadius: 25,
    marginBottom: 14
  } as ViewStyle,

  BackgroundImage: {
    height: '100%',
    width: '100%',
  } as ImageStyle,

  TopArrow: {
    position: 'absolute',
    top: 9,
    right: 9,
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: colors.palette.white03,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 1,
  } as ViewStyle,

  RewardsDetailsContainer: {
    flex: 1,
    alignItems: 'center'
  } as ViewStyle,

  ProductImageContainer: {
    marginTop: 25,
    alignItems: 'center',
    justifyContent: 'center',
    width: '70%',
    height: 184,
  } as ViewStyle,

  ProductImage: {
    width: '100%',
    height: '100%',
  } as ImageStyle,

  ProductText1: {
    fontFamily: fonts.medium,
    fontSize: 22,
    marginTop: 13,
  } as TextStyle,

  ProductText2: {
    fontFamily: fonts.regular,
    fontSize: 14,
    marginTop: 4,
  } as TextStyle,

  ButtonContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginHorizontal: 35,
    paddingBottom: 30,
  } as ViewStyle,

  RewardsPointsButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 4,
    width: 114,
    height: 44,
    backgroundColor: colors.palette.blue47,
  } as ViewStyle,

  RewardDiamondIcon: {
    width: 31,
    height: 22,
  } as ImageStyle,

  ProductPointsText: {
    fontFamily: fonts.bold,
    fontSize: 19,
    marginLeft: 11,
    lineHeight: 23
  } as TextStyle,

  ClaimButton: {
    marginLeft: 14,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.palette.white,
    borderRadius: 4,
    width: 126,
    height: 51,
  } as ViewStyle,

  ClaimButtonText: {
    fontFamily: fonts.medium,
    fontSize: 21,
    color: colors.palette.black5F,
    lineHeight: 26
  } as TextStyle,

  ActivityIndicator: {
    marginVertical: 20,
  } as ViewStyle,

})
