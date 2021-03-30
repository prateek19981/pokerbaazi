import { ImageStyle, StatusBar, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@utils'

export const IconWidth = 24

export const styles = StyleSheet.create({
  ModalStyle: {
    zIndex: 150,
  } as ViewStyle,

  ModalContainerStyle: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  } as ViewStyle,

  Container: {
    height: '100%',
    width: '100%',
  } as ViewStyle,

  InnerContainer: {
    display: 'none',
    marginTop: Device.isAndroid ? (Device.insetTop ? Device.insetTop : StatusBar.currentHeight) : Device.insetTop,
    justifyContent: 'center',
    alignItems: 'center',
    height: '100%',
    width: Device.windowWidth,
  } as ViewStyle,

  PopupContainer: {
    height: '100%',
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  } as ViewStyle,

  FooterContainer: {
    position: 'absolute',
    zIndex: 10000,
    bottom: Device.insetBottom,
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'center',
    width: '50%',
    justifyContent: 'space-between',
  },

  IconContainer: {
    height: 50,
    width: 50,
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
    borderColor: colors.palette.blue06,
    borderWidth: 1,
    borderRadius: 25,
    backgroundColor: colors.palette.blue48,
  } as ViewStyle,

  CardWinner: {
    position: 'absolute',
    height: 434,
    width: 392,
    top: 80,
    justifyContent: 'center',
    alignItems: 'center',
  } as ImageStyle,

  WinnerAmount: {
    fontSize: 32,
    fontFamily: fonts.medium,
    color: colors.palette.grey3E,
    position: 'absolute',
    top: '57%',
    paddingVertical: 0,
    height: 38,
    includeFontPadding: false,
    textAlign: 'center',
  } as TextStyle,

  RankAmount: {
    position: 'absolute',
    top: '15%',
    fontSize: 42,
    fontFamily: fonts.medium,
    color: colors.palette.yellowFB,
  },

  TournamentName: {
    position: 'absolute',
    top: '46.5%',
    fontSize: 14,
    fontFamily: fonts.regular,
    color: colors.palette.brownAD,
    paddingVertical: 0,
    includeFontPadding: false,
    textAlign: 'center',
  },

  // ------------------ Bounty Popup ------------------- //

  BountyPopupContainer: {
    height: '100%',
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  } as ViewStyle,

  BountyAmount: {
    fontSize: 32,
    fontFamily: fonts.medium,
    color: colors.palette.grey3E,
    position: 'absolute',
    top: '42.5%',
    height: 38,
    includeFontPadding: false,
    textAlign: 'center',
  } as TextStyle,

  KOPlayersText: {
    position: 'absolute',
    fontSize: 100,
    fontFamily: fonts.medium,
    color: colors.palette.redFF3,
    textShadowColor: colors.palette.black,
    textShadowOffset: { width: 4, height: 1 },
    textShadowRadius: 2,
    includeFontPadding: false,
    padding: 0,
    height: 100,
    top: '69%',
  } as TextStyle,

  CardBounty: {
    position: 'absolute',
    height: 547,
    width: 392,
    top: 80,
    justifyContent: 'center',
    alignItems: 'center',
  } as ImageStyle,

})
