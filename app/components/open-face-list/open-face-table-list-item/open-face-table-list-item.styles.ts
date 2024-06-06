import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'

const CARD_BORDER_RADIUS = 16
export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  CardContainerWrapper: {
    borderRadius: CARD_BORDER_RADIUS,
    borderCurve: 'continuous',
    borderWidth: 1,
    borderColor: isDark ? colors.palette.black0E : colors.palette.greyE9E,

    marginHorizontal: 8,
    marginVertical: 6,
    backgroundColor: colors.cardViewBackgroundColor,
  } as ViewStyle,

  CardContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    height: 65,
  } as ViewStyle,

  TableContentIcon: {
    alignSelf: 'center',
    marginTop: 7,
  } as ImageStyle,

  TableDetailsContainer: {
    justifyContent: 'space-between',
    alignItems: 'center',
    width: '19%',
  } as ViewStyle,

  TableDetailsPineappleContainer: {
    justifyContent: 'center',
    alignItems: 'flex-start',
    width: '20%',
  } as ViewStyle,

  TableDetailsHeadsUpContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    width: '20%',
  } as ViewStyle,

  TableDetails: {
    fontSize: 16,
    lineHeight: 19,
    marginTop: 5,
    marginBottom: 4,
    fontFamily: fonts.regular,
    color: colors.cardViewSectionHeaderValueColor,
  } as TextStyle,

  TableDetailsValues: {
    fontSize: 10,
    fontFamily: fonts.regular,
    color: colors.palette.grey9D,
  } as TextStyle,

  TableDetailsValuesRit: {
    fontSize: 10,
    fontFamily: fonts.regular,
    color: colors.palette.grey9D,
    marginTop: 2,
    width: 60,
    textAlign: 'center',
  } as TextStyle,

  TableDetailsValuesMiddle: {
    fontSize: 10,
    fontFamily: fonts.regular,
    color: colors.palette.grey9D,
    marginTop: -2,
  } as TextStyle,

  MinBuyinContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignContent: 'center',
    alignItems: 'center',
  } as ViewStyle,

  PineappleImage: {
    width: 40,
    height: 60,
    marginBottom: 16,
    opacity: 0.9,
    transform: [{
      rotate: '-40deg'
    }]
  } as ImageStyle,

  HeadsUpImage: {
    width: 32,
    height: 32,
  } as ImageStyle,

  HeadsUpImageDisabled: {
    tintColor: colors.palette.greyEBF,
  } as ImageStyle,

  ContentIconRowImage: {
    right: 5,
    width: 16,
    height: 16,
  } as ImageStyle,

  BottomTableDetailsContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 99,
    elevation: 99,
  } as ViewStyle,

  TurboBackgroundImg: {
    position: 'absolute',
    top: 15,
    right: 0,
    width: 24,
    height: 36,
    opacity: 0.2,
  } as ImageStyle,

  TurboContainer: {
    position: 'absolute',
    top: -6,
    left: 2,
  } as ViewStyle,

  AnonymousIcon: {
    width: 26,
    height: 26,
    marginTop: -4,
  },

  TestLabel: {
    fontSize: 8,
    position: 'absolute',
    top: 4,
    right: 6,
    color: colors.inverseBlackWhiteColor,
    fontFamily: fonts.regular,
  } as TextStyle,

  PlayingIconWrapper: {
    flexDirection: 'row',
    position: 'absolute',
    top: 0,
    right: 0,
    height: 22,
    paddingHorizontal: 8,
    backgroundColor: colors.palette.green35,
    alignItems: 'center',
    justifyContent: 'center',
    borderTopRightRadius: CARD_BORDER_RADIUS,
    borderBottomLeftRadius: 10,
    borderTopLeftRadius: 0,
    borderBottomRightRadius: 0,
  } as ViewStyle,

})
