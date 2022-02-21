import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@utils'
import { Z_INDEX_MODALS } from '../../poker-table-view/poker-table-view.config'

export const IconWidth = 24

export const styles = StyleSheet.create({
  ModalStyle: {
    zIndex: Z_INDEX_MODALS.BOUNTY,
    backgroundColor: colors.palette.black0090
  } as ViewStyle,

  ModalContentContainer: {
    height: '100%',
    width: '100%',
    justifyContent: 'center',
    marginTop: Device.tableTabsTop,
  } as ViewStyle,

  Container: {
    height: '100%',
    width: '100%',
  } as ViewStyle,

  InnerContainer: {
    display: 'none',
    flex: 0.75,
    alignItems: 'center',
    justifyContent: 'space-between',
  } as ViewStyle,

  FooterContainer: {
    flex: 0.25,
    marginBottom: Device.insetBottom,
    width: Device.screenWidth,
    paddingHorizontal: 20,
    alignItems: 'center'
  } as ViewStyle,

  ShareButton: {
    backgroundColor: colors.palette.green4E,
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
    width: 175,
    height: 50,
    borderRadius: 4,
    marginBottom: 14
  } as ViewStyle,

  ButtonText: {
    color: colors.palette.white,
    fontSize: 16,
    fontFamily: fonts.regular
  } as TextStyle,

  IconsContainer: {
    width: '50%',
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'center',
    justifyContent: 'space-around',
  } as ViewStyle,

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

  RankAmount: {
    marginTop: 25,
    fontSize: 42,
    fontFamily: fonts.medium,
    color: colors.palette.yellowFB,
    alignSelf: 'center',
    textAlign: 'center',
    includeFontPadding: false,
    paddingVertical: 0,
  } as TextStyle,

  WinRankText: {
    position: 'relative',
    top: Device.isIOS ? '55%' : '60%',
  } as TextStyle,

  TournamentName: {
    marginHorizontal: 15,
    fontSize: 22,
    fontFamily: fonts.regular,
    color: colors.palette.yellowE00,
    paddingVertical: 0,
    includeFontPadding: false,
    textAlign: 'center',
    textAlignVertical: 'top',
    paddingTop: 0,
    paddingBottom: 0,
  } as TextStyle,

  WinningText: {
    fontSize: 34,
    fontFamily: fonts.medium,
    color: colors.palette.yellowE00,
    textShadowColor: colors.palette.yellowA3,
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 1,
    includeFontPadding: false,
    textAlign: 'center',
    flex: 0.3,
  } as TextStyle,

  WinnerAmount: {
    fontSize: 46,
    marginHorizontal: 15,
    fontFamily: fonts.medium,
    color: colors.palette.yellow79,
    textShadowColor: colors.palette.yellow05,
    textShadowOffset: { width: 3, height: 3 },
    textShadowRadius: 2,
    paddingVertical: 0,
    includeFontPadding: false,
    textAlign: 'center',
    flex: 0.7,
  } as TextStyle,

  ShieldImageContainer: {
    height: 310,
    width: '100%',
    overflow: 'hidden',
  } as ViewStyle,

  ShieldImage: {
    height: 300,
    width: '100%',
    overflow: 'hidden',
    alignSelf: 'center',
    alignItems: 'center',
  } as ImageStyle,

  WinnerContainer: {
    display: 'none',
    flex: 0.75,
    alignItems: 'center',
    marginTop: 50,
  } as ViewStyle,

  RankContainer: {
    marginTop: 70,
    justifyContent: 'center'
  } as ViewStyle,

  TournamentNameContainer: {
    marginTop: 40,
    alignItems: 'flex-start',
    justifyContent: 'flex-start'
  } as ViewStyle,

  BountyTextContainer: {
    height: 295,
    justifyContent: 'flex-end',
    alignItems: 'center',
  } as ViewStyle,

  // ------------------ Bounty Popup ------------------- //

  WonText: {
    fontSize: 34,
    fontFamily: fonts.medium,
    color: colors.palette.yellowE00,
    textShadowColor: colors.palette.yellowA3,
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 1,
    textAlign: 'center',
    includeFontPadding: false,
    textAlignVertical: 'bottom'
  } as TextStyle,

  BountyAmount: {
    fontSize: 46,
    fontFamily: fonts.medium,
    color: colors.palette.yellow79,
    textShadowColor: colors.palette.yellow05,
    textShadowOffset: { width: 3, height: 3 },
    textShadowRadius: 2,
    textAlign: 'center',
    includeFontPadding: false,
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
    height: 370,
    width: '100%',
    justifyContent: 'flex-start',
  } as ImageStyle,

  CardBountyKO: {
    flex: 0.4,
    height: 171,
    width: 242,
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
  } as ImageStyle,

  WinningTextContainer: {
    position: 'absolute',
    top: 250,
    height: 220,
  } as ViewStyle,

  BountyContainer: {
    flex: 0.6,
    width: '100%',
    overflow: 'hidden',
  } as ViewStyle,

  // ------------------ Ticket Details ------------------- //

  WinnerTicketContainer: {
    display: 'none',
    alignItems: 'center'
  } as ViewStyle,

  WinnerTicketImage: {
    height: 112.5,
    width: 250,
    paddingStart: 18.5,
    paddingEnd: 50,
  } as ViewStyle,

  TicketDetailsLabel: {
    fontFamily: fonts.medium,
    color: colors.palette.red222,
    fontSize: 12,
    marginTop: 5,
  } as TextStyle,

  TicketTourneyName: {
    fontFamily: fonts.regular,
    color: colors.palette.black00,
    fontSize: 14,
    lineHeight: 18,
    height: 36,
    paddingTop: 0,
    marginBottom: 5
  } as TextStyle,

  TicketTourneyTime: {
    fontFamily: fonts.regular,
    color: colors.palette.black00,
    fontSize: 14,
    lineHeight: 18,
    paddingTop: 0
  } as TextStyle,

  // ------------------ Refund Details ------------------- //

  RefundContainer: {
    display: 'none',
    alignItems: 'center',
  } as ViewStyle,

  RefundBackgroundImage: {
    height: 133,
    width: 319,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 10,
  } as ViewStyle,

  RefundAmountContainer: {
    flexDirection: 'row',
    alignItems: 'baseline',
    justifyContent: 'center'

  } as ViewStyle,

  RefundIcon: {
    height: 15,
    width: 20,
    marginRight: 5
  } as ImageStyle,

  RefundAmount: {
    fontFamily: fonts.medium,
    fontSize: 20,
    color: colors.palette.green22
  } as TextStyle,

  RefundTitle: {
    fontFamily: fonts.medium,
    color: colors.palette.white,
    fontSize: 14,
    marginTop: 12,
    textAlign: 'center'
  } as TextStyle,

  RefundDescription: {
    fontFamily: fonts.regular,
    color: colors.palette.greyBB,
    fontSize: 12,
    marginTop: 5,
    textAlign: 'center'
  } as TextStyle,

  RefundButtonsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
  } as ViewStyle,

  SupportButton: {
    flex: 1,
    backgroundColor: colors.palette.blue48,
    justifyContent: 'center',
    alignItems: 'center',
    height: 50,
    borderRadius: 4,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: colors.palette.white
  } as ViewStyle,

  TransactionsButton: {
    flex: 1,
    backgroundColor: colors.palette.green4E,
    justifyContent: 'center',
    alignItems: 'center',
    height: 50,
    borderRadius: 4,
    marginBottom: 14,
    marginLeft: 10,
  } as ViewStyle,

})
