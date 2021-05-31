import { ImageStyle, StatusBar, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@utils'

export const IconWidth = 24

export const styles = StyleSheet.create({
  ModalStyle: {
    zIndex: 150,
    backgroundColor: colors.palette.black90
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
    alignItems: 'center',
  } as ViewStyle,

  FooterContainer: {
    position: 'absolute',
    zIndex: 10000,
    bottom: Device.insetBottom,
    alignItems: 'center',
    alignSelf: 'center',
    width: 175,
  },

  ShareButton: {
    backgroundColor: colors.palette.green4E,
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
    height: 50,
    borderRadius: 4,
    marginBottom: 14
  },

  ShareButtonText: {
    color: colors.palette.white,
    fontSize: 18,
    fontFamily: fonts.regular
  },

  IconsContainer: {
    width: '80%',
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'center',
    justifyContent: 'space-around',
  },

  IconContainer: {
    height: 50,
    width: 50,
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
    borderColor: colors.palette.green4E,
    borderWidth: 1,
    borderRadius: 25,
    backgroundColor: colors.palette.blue48,
  } as ViewStyle,

  CardWinner: {
    position: 'absolute',
    height: 356,
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  } as ImageStyle,

  WinnerAmount: {
    fontSize: 46,
    fontFamily: fonts.medium,
    color: colors.palette.yellow79,
    textShadowColor: colors.palette.yellow05,
    textShadowOffset: { width: 3, height: 3 },
    textShadowRadius: 2,
    top: '60%',
    paddingVertical: 0,
    // height: 38,
    includeFontPadding: false,
    textAlign: 'center',
    width: '90%',
  } as TextStyle,

  RankAmount: {
    position: 'absolute',
    top: '31%',
    fontSize: 42,
    fontFamily: fonts.medium,
    color: colors.palette.yellowFB,
  },

  WinRankText: {
    position: 'relative',
    top: Device.isIOS ? '55%' : '60%',
  },

  TournamentName: {
    // position: 'absolute',
    width: '90%',
    top: Device.isIOS ? '43%' : '60%',
    fontSize: 22,
    fontFamily: fonts.regular,
    color: colors.palette.yellowE00,
    paddingVertical: 0,
    includeFontPadding: false,
    textAlign: 'center',
  },

  // ------------------ Bounty Popup ------------------- //

  BountyPopupContainer: {
    height: '100%',
    width: '100%',
    alignItems: 'center',
  } as ViewStyle,

  WonText: {
    fontSize: 34,
    fontFamily: fonts.medium,
    color: colors.palette.yellowE00,
    textShadowColor: colors.palette.yellowA3,
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 1,
    position: 'absolute',
    top: '55%',
    // height: 38,
    includeFontPadding: false,
    textAlign: 'center',
  },

  BountyAmount: {
    fontSize: 46,
    fontFamily: fonts.medium,
    color: colors.palette.yellow79,
    textShadowColor: colors.palette.yellow05,
    textShadowOffset: { width: 3, height: 3 },
    textShadowRadius: 2,

    position: 'absolute',
    top: '67%',
    // height: 38,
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
    top: '10%',
  } as TextStyle,

  CardBountyWon: {
    // position: 'absolute',
    height: 356,
    width: '100%',
    // top: 0,
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden'
  } as ImageStyle,

  CardBountyKO: {
    // position: 'absolute',
    height: 171,
    width: 242,
    // top: 200,
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center'
  } as ImageStyle,

})
