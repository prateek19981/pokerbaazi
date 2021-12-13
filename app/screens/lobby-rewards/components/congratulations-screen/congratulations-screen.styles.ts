import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@utils'

export const styles = StyleSheet.create({
  Container: {
    flex: 1,
    alignItems: 'center'
  } as ViewStyle,

  ContainerGradient: {
    ...StyleSheet.absoluteFillObject
  } as ViewStyle,

  ProgressBarContainer: {
    marginTop: 12,
    alignItems: 'center',
    marginBottom: 8,
  } as ViewStyle,

  ProgressBar: {
    backgroundColor: colors.palette.yellowFFF,
    borderRadius: 2
  } as ViewStyle,

  ImageContainer: {

  } as ViewStyle,

  LevelProgress: {
    height: 4,
    backgroundColor: colors.palette.black03
  } as ViewStyle,

  CrossIconContainer: {
    alignSelf: 'flex-end',
    paddingTop: 10,
    paddingRight: 10
  } as ViewStyle,

  CongratulationsImageContainer: {
    marginTop: 40,
    width: 332,
    height: 223,
  } as ViewStyle,

  CongratulationsDetailsContainer: {
    alignItems: 'center'
  } as ViewStyle,

  CongratulationsImage: {
    width: '100%',
    height: '100%'
  } as ImageStyle,

  HeadingText1: {
    fontFamily: fonts.regular,
    fontSize: 24,
    lineHeight: 32,
    color: colors.palette.yellow23,
    marginTop: 34
  } as TextStyle,

  HeadingText2: {
    fontFamily: fonts.regular,
    fontSize: 15,
    lineHeight: 18,
    color: colors.palette.blueF6,
    marginTop: 7
  } as TextStyle,

  RewardsPointsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 31,
    width: 163,
    height: 62,
    backgroundColor: colors.palette.blue60,
    borderWidth: 1,
    borderColor: colors.palette.grey,
    marginTop: 36
  } as ViewStyle,

  DiamondIcon: {
    width: 42,
    height: 42,
  } as ImageStyle,

  ShareContainer: {
    marginTop: 22,
    alignItems: 'center'
  } as ViewStyle,

  ShareTextContainer: {
    flexDirection: 'row',
  } as ViewStyle,

  ShareText: {
    fontSize: 14,
    fontFamily: fonts.medium,
    color: colors.palette.white,
    lineHeight: 17
  } as TextStyle,

  RewardsPointValue: {
    marginLeft: 9,
    fontFamily: fonts.bold,
    color: colors.palette.white,
    fontSize: 28,
    lineHeight: 33,
  } as TextStyle,

  SocialIconContainer: {
    marginTop: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
  } as ViewStyle,

  SocialIcons: {
    flexDirection: 'row'
  } as ViewStyle,

  MH5: {
    marginHorizontal: 13
  } as ViewStyle,

  ContinueButtonContainer: {
    alignItems: 'center',
    flex: 1,
    justifyContent: 'flex-end',
    marginBottom: 18
  } as ViewStyle,

  ContinueButtonTitle: {
    fontSize: 14,
    lineHeight: 14,
    fontFamily: fonts.medium,
    color: colors.palette.white,
    textTransform: 'uppercase'
  } as TextStyle,

  ContinueButton: {
    borderRadius: 5,
    backgroundColor: colors.palette.blue5C,
    height: 50,
  } as ViewStyle,

  ContinueButtonContentContainer: {
    width: Device.screenWidth - 18,
  } as ViewStyle,
})
