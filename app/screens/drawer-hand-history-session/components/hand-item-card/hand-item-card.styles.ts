import { colors, fonts } from '@theme'
import { StyleSheet, TextStyle, ViewStyle } from 'react-native'

export const styles = StyleSheet.create({
  FlexContainerBetween: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  } as ViewStyle,

  FlexCardsContainer: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-evenly'
  } as ViewStyle,

  CardsView: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center'
  } as ViewStyle,

  CustomStyles: {
    marginBottom: 16
  } as ViewStyle,

  CopyIcon: {
    marginLeft: 4
  } as ViewStyle,

  HandId: {
    fontSize: 11,
    lineHeight: 13,
    color: colors.palette.black212,
    fontFamily: fonts.medium
  } as TextStyle,

  Date: {
    fontSize: 10,
    lineHeight: 13,
    fontFamily: fonts.regular,
    color: colors.palette.grey909
  } as TextStyle,

  DividerContainer: {
    overflow: 'hidden',
    height: 2,
    marginVertical: 16
  } as ViewStyle,

  DashedDivider: {
    borderStyle: 'dashed',
    borderWidth: 0.5,
    borderColor: colors.palette.greyD3D
  } as ViewStyle,

  PlayCardsContainer: {
    flex: 1,
    justifyContent: 'center'
  } as ViewStyle,

  BoardCardsContainer: {
    flex: 1,
    justifyContent: 'center'
  } as ViewStyle,

  Label: {
    fontSize: 11,
    lineHeight: 13,
    fontFamily: fonts.semibold,
    color: colors.palette.grey373,
    marginTop: 8
  } as TextStyle,

  GradientLine: {
    width: 0.5,
    height: 65
  } as ViewStyle,

  CardMargin: {} as ViewStyle,

  HandPlayButton: {
    height: 32,
    borderRadius: 8,
    borderColor: colors.palette.white,
    backgroundColor: colors.palette.blue100,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 16,
    flexDirection: 'row'
  } as ViewStyle,

  ReplayText: {
    color: colors.palette.white,
    marginLeft: 4,
    fontSize: 12,
    fontFamily: fonts.medium
  } as TextStyle,

  SplashText: {
    textAlign: 'center',
    fontFamily: fonts.medium,
    color: colors.palette.brown432,
    fontSize: 10
  } as TextStyle,

  SplashTextAmount: {
    fontFamily: fonts.bold
  } as TextStyle,

  VerticalDivider: {
    height: 24,
    width: 1,
    borderRadius: 20,
    backgroundColor: colors.palette.greyE9E
  } as ViewStyle,

  SplashContainer: {
    paddingHorizontal: 4,
    backgroundColor: colors.palette.yellowED,
    borderRadius: 4,
    borderWidth: 0.5,
    borderColor: colors.palette.brown432,
    alignSelf: 'flex-start',
    marginLeft: 16,
    marginVertical: 8,
    flexDirection: 'row',
    alignItems: 'center'
  } as ViewStyle,

  SplashAmount: {
    fontSize: 10,
    fontFamily: fonts.bold,
    color: colors.palette.brown763
  } as TextStyle,

  MainInfo: {
    padding: 16,
    elevation: 2
  } as ViewStyle
})
