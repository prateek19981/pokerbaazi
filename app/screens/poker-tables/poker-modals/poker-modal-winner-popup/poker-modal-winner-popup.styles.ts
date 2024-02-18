import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@baazi-games/rn-utils-device'
import { Z_INDEX_MODALS } from '../../poker-table-view/poker-table-view.config'

export const styles = StyleSheet.create({

  Modal: {
    zIndex: Z_INDEX_MODALS.WINNER_CONGRATS_POPUP,
    elevation: Z_INDEX_MODALS.WINNER_CONGRATS_POPUP * 2,
  } as ViewStyle,

  ModalContainer: {
    bottom: 0.05 * Device.screenHeight,
  } as ViewStyle,

  PopupContainer: {
    width: Device.tableWidth,
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: Z_INDEX_MODALS.WINNER_CONGRATS_POPUP,
    bottom: -0.1 * Device.screenHeight,
  } as ViewStyle,

  BustOutCongratulationsContainer: {
    bottom: -0.08 * Device.screenHeight,
  } as ViewStyle,

  BustOutContainer: {
    bottom: -0.15 * Device.screenHeight,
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
    elevation: Z_INDEX_MODALS.WINNER_CONGRATS_POPUP * 2,
  } as ViewStyle,

  CloseImage: {
    width: 12,
    height: 12,
  } as ImageStyle,

  ShareView: {
    height: 0.62 * Device.screenHeight,
    alignItems: 'center',
  } as ViewStyle,

  ShareViewCapturing: {
  } as ViewStyle,

  CongratulationsPopup: {
    position: 'absolute',
    width: 0.95 * Device.tableWidth,
    height: '100%',
    zIndex: Z_INDEX_MODALS.WINNER_CONGRATS_POPUP,
    bottom: -0.07 * Device.screenHeight,
  } as ImageStyle,

  TournamentBustOutCongratulationsPopup: {
    bottom: -0.08 * Device.screenHeight,
  } as ImageStyle,

  TournamentBustOutPopup: {
    bottom: -0.13 * Device.screenHeight,
  } as ImageStyle,

  TournamentCongratulationsPopup: {
    bottom: -0.09 * Device.screenHeight,
  } as ImageStyle,

  MegaSplashPopup: {
    bottom: -0.11 * Device.screenHeight,
  } as ImageStyle,

  TournamentBountyPopup: {
    width: 0.85 * Device.tableWidth,
    bottom: -0.0925 * Device.screenHeight,
  } as ImageStyle,

  LightsCelebration: {
    position: 'absolute',
    zIndex: Z_INDEX_MODALS.COMMON_MODAL,
    bottom: 100 + (Device.isIOS ? 0 : 20),
    width: Device.tableWidth,
    height: '100%',
  } as ImageStyle,

  Trophy: {
    width: '100%',
    height: 0.35 * Device.screenHeight,
    position: 'absolute',
    zIndex: Z_INDEX_MODALS.COMMON_MODAL,
    top: -(Device.isIOS ? 35 : 50),
  } as ImageStyle,

  Chip: {
    width: '100%',
    height: 0.35 * Device.screenHeight,
    position: 'absolute',
    zIndex: Z_INDEX_MODALS.COMMON_MODAL,
    top: -(Device.isIOS ? 20 : 35),
  } as ImageStyle,

  CoinsContainer: {
    flexDirection: 'row',
    position: 'absolute',
    width: 0.8 * Device.tableWidth,
    justifyContent: 'space-between',
    top: 0.1375 * Device.screenHeight,
    zIndex: Z_INDEX_MODALS.WINNER_CONGRATS_POPUP,
  } as ViewStyle,

  Coins: {
    width: 60,
    height: 40,
  } as ImageStyle,

  SparklesCelebration: {
    width: '100%',
    height: '100%',
    bottom: 0.18 * Device.screenHeight,
    position: 'absolute',
    zIndex: Z_INDEX_MODALS.COMMON_MODAL,
  } as ImageStyle,

  TourneyCelebrationContainer: {
    width: '100%',
    height: '100%',
    zIndex: Z_INDEX_MODALS.WINNER_CONGRATS_POPUP,
    position: 'absolute',
  } as ViewStyle,

  TourneyCelebration: {
    width: '100%',
    height: '100%',
  } as ImageStyle,

  SplashCelebrationContainer: {
    zIndex: 0,
  } as ViewStyle,

  WinnerInfoText: {
    marginTop: 10,
    marginBottom: 20,
    marginHorizontal: 56,
    color: colors.palette.yellowFFEC,
    fontSize: 14,
    fontFamily: fonts.regular,
    textAlign: 'center',
  } as TextStyle,

  WinnerInfoTextBold: {
    fontFamily: fonts.semibold
  } as TextStyle,

  ActionButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    alignSelf: 'center',
    zIndex: Z_INDEX_MODALS.WINNER_CONGRATS_POPUP,
    width: 0.9 * Device.tableWidth,
    height: 40,
  } as ViewStyle,

  CommonButtons: {
    justifyContent: 'space-around',
    marginTop: -0.01 * Device.screenHeight,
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
    color: colors.palette.orange505,
  } as TextStyle,

  SubHeaderTextBB: {
    fontSize: 14,
    fontFamily: fonts.semibold,
    textAlign: 'center',
    color: colors.palette.orange505,
  } as TextStyle,

  SubHeaderTextPlus: {
    fontSize: 20,
    fontFamily: fonts.semibold,
    textAlign: 'center',
    color: colors.palette.orange505,
  } as TextStyle,

})
