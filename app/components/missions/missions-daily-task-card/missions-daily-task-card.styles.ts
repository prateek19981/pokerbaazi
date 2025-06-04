import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'

export const styles = StyleSheet.create({
  ShadowContainer: {
    shadowOffset: {
      width: 0,
      height: 0
    },
    shadowOpacity: 0
  } as ViewStyle,

  TopContainer: {
    backgroundColor: colors.palette.white,
    borderRadius: 16,
    paddingBottom: 16
  } as ViewStyle,

  Container: {
    marginTop: 16,
    marginHorizontal: 16,
    backgroundColor: colors.palette.greyF2,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.palette.white0E9
  } as ViewStyle,

  EndsInContainer: {
    borderTopEndRadius: 8,
    alignSelf: 'flex-end',
    right: -6,
    top: -1
  } as ViewStyle,

  EndsInTextContainer: {
    borderTopEndRadius: 10,
    borderTopLeftRadius: 4,
    borderBottomLeftRadius: 4,
    borderWidth: 0.5,
    borderColor: colors.palette.redF27,
    backgroundColor: colors.palette.white,
    zIndex: 1,
    height: 20,
    width: 70,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden'
  } as ViewStyle,

  BirthdayTextContainer: {
    width: null,
    paddingHorizontal: 8
  } as ViewStyle,

  TimerBackground: {
    borderTopEndRadius: 10,
    borderTopLeftRadius: 4,
    borderBottomLeftRadius: 4,
    backgroundColor: colors.palette.lightOrange50,
    ...StyleSheet.absoluteFillObject
  } as ViewStyle,

  Shimmer: {
    height: 18,
    width: 66,
    borderTopEndRadius: 8
  } as ViewStyle,

  ExpiresText: {
    fontSize: 12,
    fontFamily: fonts.regular,
    color: colors.palette.black80
  } as TextStyle,

  EndsInText: {
    fontSize: 12,
    fontFamily: fonts.regular,
    color: colors.palette.redF27
  } as TextStyle,

  RibbonBackground: {
    position: 'absolute',
    overflow: 'hidden',
    width: 5,
    bottom: -5,
    right: 0,
    zIndex: 0
  } as ViewStyle,

  RibbonView: {
    backgroundColor: colors.palette.redF27,
    right: 0,
    height: 10,
    width: 10,
    transform: [
      { translateX: -7 },
      { rotate: '45deg' }
    ]
  } as ViewStyle,

  TitleText: {
    fontSize: 14,
    color: colors.palette.black,
    fontFamily: fonts.medium,
    marginHorizontal: 16
  } as TextStyle,

  FooterContainer: {
    flexDirection: 'row',
    backgroundColor: colors.palette.greyF2,
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderBottomStartRadius: 16,
    borderBottomEndRadius: 16,
    gap: 1
  } as ViewStyle,

  FooterSubContainer: {
    flexDirection: 'row',
    flexShrink: 1,
    alignItems: 'center'
  } as ViewStyle,

  CoinRupeeLottie: {
    height: 40,
    width: 40,
    marginRight: 10
  } as ViewStyle,

  PrizeTextContainer: {
    flexShrink: 1
  } as ViewStyle,

  PrizeLabelText: {
    fontSize: 12,
    fontFamily: fonts.medium,
    color: colors.palette.grey646
  } as TextStyle,

  PrizeValueText: {
    fontSize: 18,
    fontFamily: fonts.bold,
    color: colors.palette.redF27
  } as TextStyle,

  ActionButton: {
    height: 28,
    backgroundColor: colors.palette.blue67,
    borderRadius: 8,
    paddingHorizontal: 10,
    justifyContent: 'center',
    alignItems: 'center'
  } as TextStyle,

  ActionButtonText: {
    color: colors.palette.white
  } as TextStyle,

  ActionButtonLoader: {
    position: 'absolute',
    backgroundColor: colors.palette.blue67,
    borderRadius: 4,
    top: 0,
    bottom: 0,
    left: 0,
    right: 0,
    alignItems: 'center',
    justifyContent: 'center'
  } as TextStyle
})
