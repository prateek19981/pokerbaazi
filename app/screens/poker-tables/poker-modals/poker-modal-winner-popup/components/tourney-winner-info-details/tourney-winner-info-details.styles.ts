import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@baazi-games/rn-utils-device'

export const styles = StyleSheet.create({
  TourneyWinnerInfoDetails: {
    marginBottom: 10,
    alignItems: 'center',
  } as ViewStyle,

  WinnerInfoBackground: {
    width: 0.75 * Device.screenWidth,
    height: 130,
    resizeMode: 'contain',
  } as ImageStyle,

  TourneyWinnerContainer: {
    position: 'absolute'
  } as ViewStyle,

  TourneyBustOut: {
    position: 'relative',
    width: 0.75 * Device.screenWidth,
    backgroundColor: colors.palette.black42,
    borderWidth: 0.5,
    borderColor: colors.palette.black15,
    borderRadius: 8,
  } as ViewStyle,

  SubHeaderText: {
    fontSize: 20,
    fontFamily: fonts.bold,
    textAlign: 'center',
    color: colors.palette.white,
    marginVertical: 8,
  } as TextStyle,

  BountyText: {
    color: colors.palette.grayCBC,
    textAlign: 'center',
    fontFamily: fonts.regular,
    lineHeight: 20,
    letterSpacing: 0.2,
    marginVertical: 8,
    fontSize: 12,
  } as TextStyle,

  TourneyWinnerInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center'
  } as ViewStyle,

  TourneyWithoutBounty: {
    marginVertical: 20,
  } as ViewStyle,

  TourneyWinnerWithoutMoney: {
    paddingTop: 16,
    paddingBottom: 16,
  } as ViewStyle,

  AvatarImage: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.palette.whiteDF
  } as ImageStyle,

  TourneyWinner: {
    color: colors.palette.greyE2C,
    fontFamily: fonts.semibold,
    fontSize: 14,
    marginLeft: 8,
  } as TextStyle,

})
