import { APP_LOGO_RATIO } from '@components'
import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Z_INDEX_MODALS } from '../../poker-table-view/poker-table-view.config'

const FOOTER_BUTTON_HEIGHT = 40

export const styles = StyleSheet.create({

  Modal: {
    width: '100%',
    height: '100%',
    zIndex: Z_INDEX_MODALS.WINNER_CONGRATS_POPUP,
    elevation: Z_INDEX_MODALS.WINNER_CONGRATS_POPUP * 2
  } as ViewStyle,

  ModalContainer: {
    bottom: 0
  } as ViewStyle,

  PopupContainer: {
    width: '100%',
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: Z_INDEX_MODALS.WINNER_CONGRATS_POPUP
  } as ViewStyle,

  BustOutCongratulationsContainer: {
    bottom: 0
  } as ViewStyle,

  BustOutContainer: {
    bottom: 0
  } as ViewStyle,

  CloseButton: {
    backgroundColor: colors.palette.black42,
    bottom: 0,
    marginTop: 10,
    padding: 8,
    height: 42,
    width: 42,
    borderWidth: 1,
    borderColor: colors.palette.greyA6A,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
    zIndex: Z_INDEX_MODALS.WINNER_CONGRATS_POPUP,
    elevation: Z_INDEX_MODALS.WINNER_CONGRATS_POPUP * 2
  } as ViewStyle,

  CloseImage: {
    width: 12,
    height: 12
  } as ImageStyle,

  AppLogoContainerStyle: {
    position: 'absolute',
    left: 10,
    top: 10
  } as ViewStyle,

  AppLogoStyle: {
    width: 100,
    height: 100 / APP_LOGO_RATIO
  } as ImageStyle,

  ShareView: {
    alignItems: 'center',
    backgroundColor: colors.palette.black00,
    paddingTop: 36,
    paddingBottom: 16,
    borderRadius: 16
  } as ViewStyle,

  ShareViewCapturing: {
  } as ViewStyle,

  // Winner Popup Image Styles
  NameContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    height: 36,
    width: 280,
    flexDirection: 'row'
  } as ViewStyle,

  NameStar: {
    height: 8,
    width: 51
  } as ImageStyle,

  NameStarInverse: {
    transform: [{ rotate: '180deg' }]
  } as ImageStyle,

  NameText: {
    marginHorizontal: 12,
    fontFamily: fonts.bold,
    fontSize: 12,
    textAlign: 'center',
    color: colors.palette.white
  } as TextStyle,

  PopupTextContainer: {
    position: 'absolute',
    top: 2,
    height: 18,
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center'
  } as ViewStyle,

  PopupText: {
    fontFamily: fonts.bold,
    fontSize: 9,
    textAlign: 'center',
    color: colors.palette.brown5B31
  } as TextStyle,

  GradientLine: {
    height: 1,
    width: '100%',
    position: 'absolute'
  } as ViewStyle,

  GradientNameBG: {
    position: 'absolute',
    height: '100%',
    width: '100%'
  } as ViewStyle,

  GradientLineTop: {
    top: 0
  } as ViewStyle,

  GradientLineBottom: {
    bottom: 0
  } as ViewStyle,

  RankOuterContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10
  } as ViewStyle,

  RankText: {
    fontSize: 36,
    fontFamily: fonts.bold,
    color: colors.palette.white
  } as TextStyle,

  TotalEntriesContainer: {
    marginLeft: 8,
    alignItems: 'flex-start',
    justifyContent: 'center'
  } as ViewStyle,

  RankLabelText: {
    fontSize: 15,
    fontFamily: fonts.semibold,
    color: colors.palette.white
  }as TextStyle,

  EntriesText: {
    fontSize: 12,
    fontFamily: fonts.medium,
    color: colors.palette.greyBB
  } as TextStyle,

  FooterTextContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 16
  } as ViewStyle,

  FooterText: {
    width: 268,
    fontSize: 12,
    fontFamily: fonts.medium,
    color: colors.palette.yellowFFE299,
    textAlign: 'center'
  } as TextStyle,

  TrophyImage: {
    width: 218,
    height: 138
  } as ImageStyle,

  TournamentWinnerPopup: {
    width: 268,
    height: 83
  } as ImageStyle,

  CashPopup: {
    width: 268,
    height: 122
  } as ImageStyle,

  CongratulationsPopup: {
    marginTop: 12,
    zIndex: Z_INDEX_MODALS.WINNER_CONGRATS_POPUP
  } as ImageStyle,

  MultiDayPopup: {
    width: 268,
    height: 133
  } as ImageStyle,

  TournamentBustOutCongratulationsPopup: {
    bottom: 0
  } as ImageStyle,

  TournamentBustOutPopup: {
    bottom: 0
  } as ImageStyle,

  TournamentCongratulationsPopup: {
    bottom: 0
  } as ImageStyle,

  MegaSplashPopup: {
    bottom: 0
  } as ImageStyle,

  TournamentBountyPopup: {
    width: 0,
    bottom: 0
  } as ImageStyle,

  CoinsContainer: {
    flexDirection: 'row',
    position: 'absolute',
    width: '100%',
    justifyContent: 'space-between',
    top: 0,
    zIndex: Z_INDEX_MODALS.WINNER_CONGRATS_POPUP
  } as ViewStyle,

  Coins: {
    width: 60,
    height: 40
  } as ImageStyle,

  SparklesCelebration: {
    width: '100%',
    height: '100%',
    bottom: 0,
    position: 'absolute',
    zIndex: Z_INDEX_MODALS.COMMON_MODAL
  } as ImageStyle,

  TourneyCelebrationContainer: {
    width: '100%',
    height: '100%',
    zIndex: Z_INDEX_MODALS.WINNER_CONGRATS_POPUP,
    position: 'absolute'
  } as ViewStyle,

  TourneyCelebration: {
    width: '100%',
    height: '100%'
  } as ImageStyle,

  SplashCelebrationContainer: {
    zIndex: 0
  } as ViewStyle,

  WinnerInfoText: {
    marginTop: 10,
    marginBottom: 20,
    marginHorizontal: 56,
    color: colors.palette.yellowFFEC,
    fontSize: 14,
    fontFamily: fonts.regular,
    textAlign: 'center'
  } as TextStyle,

  WinnerInfoTextBold: {
    fontFamily: fonts.semibold
  } as TextStyle,

  ActionButtons: {
    marginTop: -FOOTER_BUTTON_HEIGHT + 44,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    alignSelf: 'center',
    zIndex: Z_INDEX_MODALS.WINNER_CONGRATS_POPUP,
    width: 268,
    height: FOOTER_BUTTON_HEIGHT
  } as ViewStyle,

  ShareButton: {
    borderColor: colors.palette.green2CB
  } as ViewStyle,

  SubHeader: {
    paddingVertical: 4,
    paddingHorizontal: 30,
    borderRadius: 100,
    backgroundColor: colors.palette.blackT80,
    alignSelf: 'center',
    borderWidth: 0.8,
    borderColor: colors.palette.greyC2,
    marginBottom: -20,
    zIndex: 2,
    elevation: 5,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle,

  SubHeaderText: {
    fontSize: 20,
    fontFamily: fonts.semibold,
    textAlign: 'center',
    color: colors.palette.orange505
  } as TextStyle,

  SubHeaderTextBB: {
    fontSize: 14,
    fontFamily: fonts.semibold,
    textAlign: 'center',
    color: colors.palette.orange505
  } as TextStyle,

  SubHeaderTextPlus: {
    fontSize: 20,
    fontFamily: fonts.semibold,
    textAlign: 'center',
    color: colors.palette.orange505
  } as TextStyle

})
