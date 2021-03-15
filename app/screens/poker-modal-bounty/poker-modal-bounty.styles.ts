import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@utils'

export const crossIconWidth = 48

export const styles = StyleSheet.create({
  ModalStyle: {
    zIndex: 150
  }as ViewStyle,

  ModalContainerStyle: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  } as ViewStyle,

  Container: {
    display: 'none',
    marginTop: Device.insetTop,
    justifyContent: 'center',
    alignItems: 'center',
    height: '100%',
    width: Device.windowWidth,
  } as ViewStyle,

  PopupContainer: {
    height: '45%',
    width: '90%',
    justifyContent: 'flex-end',
    alignItems: 'center',
    backgroundColor: colors.palette.black57,
    borderRadius: 15,
  } as ViewStyle,

  BlastRaysImage: {
    position: 'absolute',
    top: '0%',
    height: 359,
    width: 358,
  } as ImageStyle,

  VictoryImage: {
    position: 'absolute',
    height: '70%',
    width: 290,
    top: '-30%',
  } as ImageStyle,

  CongratulationsImage: {
    marginTop: 20,
    width: 303,
    height: 79,
  } as ImageStyle,

  CrossIconContainer: {
    position: 'absolute',
    bottom: '3%',
    alignSelf: 'center',
    zIndex: 10000,
  } as ViewStyle,

  CardWinner: {
    position: 'absolute',
    height: '100%',
    width: '100%',
    top: '20%',
    justifyContent: 'center',
    alignItems: 'center',
  } as ImageStyle,

  TextAmount: {
    fontSize: 26,
    fontFamily: fonts.medium,
    color: colors.palette.grey98,
    textShadowColor: colors.palette.white,
    textShadowOffset: { width: 2, height: 1 },
    textShadowRadius: 2,
  } as TextStyle,

  // ------------------ Bounty Popup ------------------- //

  BountyPopupContainer: {
    height: '50%',
    width: '90%',
    justifyContent: 'flex-end',
    alignItems: 'center',
    backgroundColor: colors.palette.black57,
    borderRadius: 15,
  } as ViewStyle,

  CoinsImage: {
    position: 'absolute',
    height: 239,
    width: 316,
    top: -120,
  } as ImageStyle,

  TitleCardText: {
    position: 'absolute',
    top: '31%',
    fontSize: 24,
    fontFamily: fonts.regular,
    color: colors.palette.white,
    textShadowColor: colors.palette.yellow255,
    textShadowOffset: { width: 2, height: 1 },
    textShadowRadius: 2,
  } as TextStyle,

  KOBlankText: {
    fontSize: 82,
    fontFamily: fonts.medium,
    color: colors.palette.redFF3,
    textShadowColor: colors.palette.black,
    textShadowOffset: { width: 4, height: 1 },
    textShadowRadius: 2,
  } as TextStyle,

  BountyDecorationLine: {
    height: 3,
    width: '40%',
    backgroundColor: colors.palette.grey62,
  } as ViewStyle,

  TotalKOImage: {
    marginTop: 40,
    width: 155,
    height: 23,
  } as ImageStyle,

  KOBlankImage: {
    height: 192,
    width: 257,
    justifyContent: 'flex-start',
    alignItems: 'center',
  } as ImageStyle,

  CardBounty: {
    position: 'absolute',
    height: 242,
    width: 403,
    top: 80,
    justifyContent: 'center',
    alignItems: 'center',
  } as ImageStyle,

  MR20: {
    marginTop: Device.insetTop + 20
  } as ViewStyle

})
