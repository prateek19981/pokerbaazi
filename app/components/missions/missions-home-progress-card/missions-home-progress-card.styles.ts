import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'

export const styles = StyleSheet.create({

  ShadowContainer: {
    shadowOffset: {
      width: 0,
      height: 0
    },
    shadowOpacity: 0,
  } as ViewStyle,

  Container: {
    marginTop: 16,
    marginHorizontal: 16,
    backgroundColor: colors.palette.white,
    borderRadius: 22,
    borderWidth: 1,
    borderColor: colors.palette.white0E9,
  } as ViewStyle,

  EndsInContainer: {
    borderTopEndRadius: 8,
    alignSelf: 'flex-end',
    right: -6,
    top: -1
  } as ViewStyle,

  EndsInTextContainer: {
    borderTopEndRadius: 8,
    borderWidth: 0.5,
    borderColor: colors.palette.redD5,
    backgroundColor: colors.palette.white,
    paddingHorizontal: 8,
    paddingVertical: 2,
    zIndex: 1
  } as ViewStyle,

  EndsInText: {
    fontSize: 12,
    fontFamily: fonts.regular,
    color: colors.palette.redD5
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
    backgroundColor: colors.palette.redD5,
    right: 0,
    height: 10,
    width: 10,
    transform: [
      { translateX: -8 },
      { rotate: '45deg' },
    ],
  } as ViewStyle,

  TitleText: {
    fontSize: 14,
    color: colors.palette.black,
    fontFamily: fonts.medium,
    marginHorizontal: 16
  } as TextStyle,

  ProgressContainer: {
    flexDirection: 'row',
    marginTop: 10,
    marginHorizontal: 16,
    alignItems: 'center'
  } as ViewStyle,

  ProgressBarContainer: {
    flex: 1
  } as ViewStyle,

  ProgressBar: {
    height: 12,
    borderWidth: 1,
    borderColor: colors.palette.red2652,
    backgroundColor: colors.palette.red2629,
    borderRadius: 6,
    marginTop: 6,
  } as ViewStyle,

  ProgressBarFill: {
    height: '100%',
    backgroundColor: colors.palette.red8F26,
    borderTopStartRadius: 6,
    borderBottomStartRadius: 6
  } as ViewStyle,

  ProgressTextContainer: {
    position: 'absolute',
    fontSize: 10,
    borderWidth: 0.5,
    borderColor: colors.palette.redD5,
    backgroundColor: colors.palette.redF9F4,
    borderRadius: 3,
    padding: 4,
  } as ViewStyle,

  ProgressText: {
    fontSize: 10,
    fontFamily: fonts.regular,
    color: colors.palette.redD5,
  } as TextStyle,

  MissionProgressText: {
    marginTop: 6,
    fontSize: 15,
    fontFamily: fonts.medium,
    color: colors.palette.black,
    marginLeft: 10,
  } as TextStyle,

  FooterContainer: {
    flexDirection: 'row',
    backgroundColor: colors.palette.red2629,
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 8,
    marginTop: 16,
    borderBottomStartRadius: 22,
    borderBottomEndRadius: 22
  } as ViewStyle,

  FooterSubContainer: {
    flexDirection: 'row',
    flex: 1
  } as ViewStyle,

  CoinRupeeLottie: {
    height: 40,
    width: 40,
    marginRight: 10,
  } as ViewStyle,

  PrizeLabelText: {
    fontSize: 12,
    fontFamily: fonts.medium,
    color: colors.palette.grey646,
    textTransform: 'capitalize',
  } as TextStyle,

  PrizeValueText: {
    fontSize: 18,
    fontFamily: fonts.bold,
    color: colors.palette.orange,
  } as TextStyle,

  ActionButton: {
    backgroundColor: colors.palette.blue67,
    borderRadius: 4,
    paddingVertical: 5,
    paddingHorizontal: 10
  } as TextStyle,

  ActionButtonText: {
    color: colors.palette.white,
    textTransform: 'uppercase',
  } as TextStyle,

  ActionButtonLoader: {
    position: 'absolute',
    backgroundColor: colors.palette.blueF7,
    borderRadius: 4,
    top: 0,
    bottom: 0,
    left: 0,
    right: 0,
    alignItems: 'center',
    justifyContent: 'center'
  } as TextStyle,
})
