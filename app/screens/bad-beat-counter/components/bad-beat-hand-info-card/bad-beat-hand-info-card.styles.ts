import { StyleSheet } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@baazi-games/rn-utils-device'

export const HandInfoCardHeight = 338.58 * Device.tableScale
export const HandInfoCardMargin = 25 * Device.tableScale

export const styles = StyleSheet.create({
  Main: {
    backgroundColor: colors.palette.blue091,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: colors.palette.grey515,
    marginVertical: HandInfoCardMargin / 2,
    minHeight: HandInfoCardHeight,
  },
  HeaderBackground: {
    width: '100%',
    aspectRatio: 5,
  },
  HeaderContainer: {
    flexDirection: 'row',
    height: 40 * Device.tableScale,
  },
  HeaderBanner: {
    flex: 1,
    overflow: 'hidden',
    borderRadius: 8,
  },
  HeaderBannerVS: {
    height: 40 * Device.tableScale,
    width: 25 * Device.tableScale,
    alignSelf: 'center',
    marginTop: 5,
  },
  WinLossText: {
    fontWeight: '500',
    fontSize: 10 * Device.tableScale,
    color: colors.palette.greyA6A,
    textAlign: 'center',
    marginTop: 6,
  },
  WinText: {
    color: colors.palette.green4E,
  },
  LossText: {
    color: colors.palette.redAE3,
  },

  GameTypeContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  GameTypeBanner: {
    height: 22 * Device.tableScale,
    left: -4,
  },
  HandPlayerTime: {
    fontSize: 12 * Device.tableScale,
    fontWeight: '400',
    color: colors.palette.grey646,
    marginRight: 16 * Device.tableScale,
    marginTop: 1
  },
  HandRankIconLeft: {
    flex: 0.65,
    transform: [{ rotate: '-3deg' }, { translateY: 7 }, { translateX: -10 }],
  },
  HandRankIconRight: {
    flex: 0.65,
    transform: [{ rotate: '3deg' }, { translateY: 7 }, { translateX: 10 }],
  },

  GameStakesContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20 * Device.tableScale,
    marginVertical: 10 * Device.tableScale,
  },
  GameStakesIcon: {
    height: 20 * Device.tableScale,
    width: 20 * Device.tableScale,
  },
  GameStakesTitle: {
    fontWeight: '500',
    fontSize: 16 * Device.tableScale,
    color: colors.palette.greyD3D,
    marginHorizontal: 6,
    marginTop: 2,
    maxWidth: Device.windowWidth * 0.28
  },
  blindDetails: {
    fontWeight: '500',
    fontSize: 16 * Device.tableScale,
    color: colors.palette.greyD3D,
  },
  GameWinAmount: {
    fontWeight: '500',
    fontSize: 16 * Device.tableScale,
    color: colors.palette.greyE9E,
    marginHorizontal: 4,
  },
  GameWinArrowIcon: {
    height: 24 * Device.tableScale,
    width: 24 * Device.tableScale,
  },

  CardsContainer: {
    marginTop: 16 * Device.tableScale,
    justifyContent: 'space-between',
    paddingHorizontal: 16
  },
  TieContainer: {
    color: colors.palette.greyD3D,
    marginTop: 8,
  },
  CardsViewTitle: {
    fontSize: 12 * Device.tableScale,
    color: colors.palette.greyD3D,
    fontFamily: fonts.semibold
  },
  CommunityTitle: {
    maxWidth: 'auto',
  },
  CardContainer: {
    flexDirection: 'row',
    marginTop: 12,
  },
  CardImageContainer: {
    marginRight: 3,
    borderRadius: 3,
    shadowOpacity: 1,
    elevation: 17,
    shadowOffset: { height: 0, width: 0 },
    shadowRadius: 0,
    alignSelf: 'flex-start'
  },
  CardImage: {
    width: 30.2 * Device.tableScale,
    height: 40.8 * Device.tableScale,
  },
  Center: {
    alignSelf: 'center'
  },
  FooterContainer: {
    aspectRatio: 9.314,
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 16,
    borderRadius: 8,
    overflow: 'hidden',
  },
  AllInTypeIcon: {
    width: 110 * Device.tableScale,
    height: 30 * Device.tableScale,
  },

  FlexRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  LargeTitle: {
    width: '70%',
  },
  Overlay: {
    height: "100%",
    width: "100%",
    position: 'absolute',
    backgroundColor: colors.palette.black60,
  },
  DefaultCardStyle: { borderWidth: 2, opacity: 1, shadowRadius: 10, borderColor: colors.palette.black75 },
  HighlightedCardStyle: {
    borderWidth: 1.5,
    padding: 0.5,
    shadowRadius: 10,
  },
  EquityContainer: {
    height: 15,
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: 5,
    paddingHorizontal: 5
  },
  EquityText: {
    color: colors.palette.white,
    fontSize: 11,
    fontFamily: fonts.medium,
    lineHeight: Device.isAndroid ? 15 : 0
  },
  PlayerAContainerStyle: {
    borderTopRightRadius: 12,
    borderBottomRightRadius: 12,
    borderLeftWidth: 2
  },
  PlayerBContainerStyle: {
    borderTopLeftRadius: 12,
    borderBottomLeftRadius: 12,
    borderRightWidth: 2
  },
  Cards: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  Row: { flexDirection: 'row', alignItems: 'center' }
})
