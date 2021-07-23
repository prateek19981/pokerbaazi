import { StyleSheet, TextStyle, ViewStyle, ImageStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@utils'

export const styles = StyleSheet.create({
  Container: {
    // marginBottom: 500
  } as ViewStyle,

  CrossIconContainer: {
    alignItems: 'flex-end',
    paddingTop: 10,
    paddingRight: 10
  } as ViewStyle,

  InfoContainer: {
    marginTop: 8,
    marginBottom: 38,
    marginHorizontal: 20,
    minHeight: Device.verticalScale(100),
  } as ViewStyle,

  InfoHeader: {
    alignItems: 'center'
  } as ViewStyle,

  TitleText: {
    fontFamily: fonts.bold,
    color: colors.palette.blue04,
    fontSize: 18,
    lineHeight: 22,
  } as TextStyle,

  SubTitleText: {
    fontFamily: fonts.regular,
    fontSize: 16,
    lineHeight: 19,
    color: colors.palette.gray7E
  } as TextStyle,

  CostTitleText: {
    marginTop: 22,
    fontFamily: fonts.medium,
    fontSize: 14,
    lineHeight: 17,
    color: colors.palette.grey9E,
  } as TextStyle,

  RewardsPointsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 21,
    width: 95,
    height: 37,
    backgroundColor: colors.palette.blueEB,
    marginTop: 7
  } as ViewStyle,

  DiamondIcon: {
    width: 22,
    height: 16,
  } as ImageStyle,

  RewardsPointsText: {
    marginLeft: 4,
    fontFamily: fonts.bold,
    fontSize: 16,
    lineHeight: 19,
    color: colors.palette.blue04,
  } as TextStyle,

  TournamentHeader: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 14
  } as ViewStyle,

  TournamentSubHeader1: {
    justifyContent: 'space-between',
  } as ViewStyle,

  TournamentSubHeader2: {
    justifyContent: 'space-between',
    marginLeft: 25
  } as ViewStyle,

  TournamentText: {
    fontFamily: fonts.regular,
    fontSize: 13,
    lineHeight: 15,
    color: colors.palette.gray7E
  } as TextStyle,

  TournamentName: {
    fontFamily: fonts.medium,
    fontSize: 14,
    lineHeight: 17,
    color: colors.palette.blue04,
    paddingTop: 15
  } as TextStyle,

  InfoText: {
    fontFamily: fonts.regular,
    color: colors.palette.black00,
    fontSize: 14,
    lineHeight: 19,
    marginBottom: 11,
    textAlign: 'center'
  } as TextStyle,

  NoteText: {
    fontFamily: fonts.regular,
    color: colors.palette.grey9E,
    fontSize: 14,
    lineHeight: 17,
    marginTop: 14,
    textAlign: 'center'
  } as TextStyle,

  ButtonWrapper: {
    flexDirection: 'row'
  } as ViewStyle,

  VerificationButtonContainer: {
    marginTop: 22,
    marginHorizontal: 15,
    flex: 1
  } as ViewStyle,

  ButtonContainer: {
    height: 40,
    borderRadius: 4,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.palette.blue04,
  } as ViewStyle,

  ButtonText: {
    fontFamily: fonts.regular,
    color: colors.palette.white,
    fontSize: 14
  } as TextStyle,

  ButtonsBetweenMargin: {
    marginLeft: 17
  } as ViewStyle,
})
