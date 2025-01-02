import { colors, fonts } from '@theme'
import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'

export const styles = StyleSheet.create({
  FlexContainerBetween: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  } as ViewStyle,

  FlexCardsContainer: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-evenly'
  } as ViewStyle,

  CardsView: {
    alignItems: 'center',
    gap: 8
  } as ViewStyle,

  DoubleCardsView: {
    gap: 14
  } as ViewStyle,

  TripleCardsView: {
    gap: 20
  } as ViewStyle,

  CustomStyles: {
    marginBottom: 16
  } as ViewStyle,

  CopyIcon: {
    marginLeft: 4
  } as ViewStyle,

  RitIcon: {
    width: 16,
    height: 16
  } as ImageStyle,

  HandIdContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6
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

  EVMSiteContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4
  } as ViewStyle,

  EVMSiteImage: {
    width: 16,
    height: 16
  } as ImageStyle,

  EVMSiteTitle: {
    fontSize: 12,
    color: colors.palette.blue142,
    fontFamily: fonts.semibold
  } as TextStyle,

  GameTypeTag: {
    minWidth: 68,
    alignSelf: 'flex-start',
    paddingVertical: 4,
    paddingHorizontal: 8,
    borderRadius: 2,
    alignItems: 'center',
    justifyContent: 'center'
  } as ViewStyle,

  GameTypeTagText: {
    color: colors.palette.white,
    fontSize: 10,
    lineHeight: 13,
    fontFamily: fonts.medium
  } as TextStyle,

  DashedDivider: {
    borderStyle: 'dashed',
    borderWidth: 0.5,
    borderColor: colors.palette.greyD3D
  } as ViewStyle,

  Label: {
    fontSize: 11,
    lineHeight: 13,
    fontFamily: fonts.semibold,
    color: colors.palette.grey373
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

  HeaderContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 8
  } as ViewStyle,

  SplashContainer: {
    paddingHorizontal: 4,
    backgroundColor: colors.palette.yellowED,
    borderRadius: 4,
    borderWidth: 0.5,
    borderColor: colors.palette.brown432,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2
  } as ViewStyle,

  SplashAmount: {
    fontSize: 10,
    fontFamily: fonts.bold,
    color: colors.palette.brown763
  } as TextStyle,

  MainInfo: {
    padding: 16,
    elevation: 2
  } as ViewStyle,

  EVCashoutTagContainer: {
    backgroundColor: colors.palette.yellowED,
    paddingVertical: 1,
    paddingHorizontal: 4,
    borderRadius: 4,
    borderWidth: 0.5,
    borderColor: colors.palette.brown432,
    flexDirection: 'row',
    gap: 2,
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle,

  EVCashoutImage: {
    height: 10,
    width: 10
  } as ImageStyle,

  EVCashoutTitle: {
    color: colors.palette.brown432,
    fontSize: 10,
    fontFamily: fonts.medium
  } as TextStyle
})
