import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'

import { colors, fonts } from '@theme'
import { Device } from '@utils'

import { Z_INDEX_MODALS } from '../../poker-table-view/poker-table-view.config'
import { MODAL_WIDTH } from '../constants'

const ListHeaderContentMargin = 62
const ListContentHeight = 40
const ListContentMargin = 20

export const SPLASH_POOL_WIDTH = MODAL_WIDTH - 40
const SPLASH_POOL_HEIGHT = SPLASH_POOL_WIDTH / (832 / 280)

export const styles = StyleSheet.create({

  Container: {
    flex: 1,
    width: MODAL_WIDTH,
    alignSelf: 'flex-end',
    backgroundColor: colors.sideDrawerBackgroundColorV2,
    justifyContent: 'space-between'
  } as ViewStyle,

  Modal: {
    zIndex: Z_INDEX_MODALS.STATS
  } as ViewStyle,

  StatsContainer: {
    flex: 1,
    paddingBottom: Device.insetBottom || 10
  } as ViewStyle,

  StatsListContainer: {
    flex: 1,
    marginTop: 28
  } as ViewStyle,

  StatsHeaderContainer: {
    paddingTop: (Device.statusBarHeight || 10) + 12,
    backgroundColor: colors.sideDrawerHeaderBackgroundColorV2
  } as ViewStyle,

  StatsDarkHeader: {
    paddingBottom: 12,
    backgroundColor: colors.palette.black61B
  } as ViewStyle,

  SplashHeaderTextContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
    paddingHorizontal: 16
  } as ViewStyle,

  SplashHeadingContainer: {
    flexDirection: 'row',
    alignItems: 'center'
  } as ViewStyle,

  SplashIcon: {
    height: 24,
    width: 24
  } as ImageStyle,

  SplashDropsHeading: {
    marginLeft: 5,
    fontFamily: fonts.medium,
    fontSize: 16,
    color: colors.palette.white
  } as TextStyle,

  SplashTimeInfoContainer: {
    flexDirection: 'row',
    alignItems: 'center'
  } as ViewStyle,

  SplashTimeBlinkerContainer: {
    backgroundColor: colors.palette.green2CB04,
    height: 10,
    width: 10,
    borderRadius: 5,
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle,

  SplashTimeBlinker: {
    backgroundColor: colors.palette.green5AD,
    height: 5,
    width: 5,
    borderRadius: 2.5
  } as ViewStyle,

  SplashTime: {
    marginLeft: 5,
    color: colors.palette.green5AD,
    fontFamily: fonts.medium,
    fontSize: 12
  } as TextStyle,

  SplashHeaderDivider: {
    backgroundColor: colors.palette.grey744,
    height: 0.5
  } as ViewStyle,

  StatsHeaderInfoContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12
  } as ViewStyle,

  StatsHeaderText: {
    fontSize: 15,
    marginLeft: 18,
    marginVertical: 12,
    fontFamily: fonts.semibold,
    color: colors.palette.white
  } as TextStyle,

  StatsHeaderGameTypeTextContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 18,
    paddingVertical: 4,
    borderRadius: 3
  } as ViewStyle,

  StatsHeaderGameTypeText: {
    fontSize: 10,
    color: colors.palette.white,
    fontFamily: fonts.bold
  } as TextStyle,

  StatsHeaderGameStakeContainer: {
    flexDirection: 'row',
    marginLeft: 8,
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle,

  StatsHeaderGameStakesIcon: {
    height: 16,
    width: 16,
    marginRight: 5
  } as ImageStyle,

  StatsHeaderGameStakes: {
    fontSize: 13,
    fontFamily: fonts.medium,
    color: colors.palette.white
  } as TextStyle,

  LottieAnimation: {
    width: '100%',
    height: 60,
    alignSelf: 'center'
  } as ViewStyle,

  ListSeparator: {
    height: 1,
    width: '90%',
    alignSelf: 'center'
  } as ViewStyle,

  ContentListHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: colors.sideDrawerContentBackgroundColorV2,
    paddingHorizontal: ListContentMargin,
    height: ListHeaderContentMargin,
    paddingBottom: 12
  } as ViewStyle,

  ContentListHeaderText: {
    color: colors.palette.greyA6A,
    fontFamily: fonts.medium,
    fontSize: 11
  } as TextStyle,

  ContentListHeaderAmount: {
    marginTop: 2,
    color: colors.palette.yellow72,
    fontFamily: fonts.bold,
    fontSize: 12
  } as TextStyle,

  ContentListHeaderDropCount: {
    textAlign: 'center'
  } as TextStyle,

  ContentListItem: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: ListContentMargin,
    height: ListContentHeight,
    backgroundColor: colors.sideDrawerHeaderBackgroundColorV2
  } as ViewStyle,

  FirstListItem: {
    borderTopLeftRadius: 12,
    borderTopRightRadius: 12,
    backgroundColor: colors.sideDrawerHeaderBackgroundColorV2,
    marginTop: -12
  } as ViewStyle,

  ContentItem: {
    flexDirection: 'row',
    alignItems: 'center'
  } as ViewStyle,

  ContentListLeftColumn: {
    flex: 0.69
  } as ViewStyle,

  ContentListRightColumn: {
    flex: 0.31,
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle,

  ContentListItemText: {
    minWidth: 67,
    color: colors.palette.white,
    fontFamily: fonts.semibold,
    fontSize: 12
  } as TextStyle,

  ContentListItemCount: {
    fontFamily: fonts.medium,
    textAlign: 'center'
  } as TextStyle,

  MegaSplashTextContainer: {
    paddingHorizontal: 3,
    paddingVertical: 2,
    borderRadius: 4,
    marginLeft: 6,
    borderWidth: 1,
    borderColor: colors.palette.yellow72,
    backgroundColor: colors.palette.yellow09,
    alignItems: 'center',
    justifyContent: 'center'
  } as ViewStyle,

  MegaSplashText: {
    fontFamily: fonts.medium,
    color: colors.palette.yellow54,
    fontSize: 10
  } as TextStyle,

  Divider: {
    width: 1,
    height: '80%',
    backgroundColor: colors.palette.black25
  } as ViewStyle,

  SplashPoolContainer: {
    width: SPLASH_POOL_WIDTH,
    height: SPLASH_POOL_HEIGHT,
    alignSelf: 'center',
    justifyContent: 'center',
    alignItems: 'center'
  } as ImageStyle,

  SplashPoolAmountContainer: {
    flexDirection: 'row',
    overflow: 'hidden',
    height: 30,
    marginTop: -SPLASH_POOL_WIDTH * 0.07
  } as ViewStyle,

  SplashPoolAmount: {
    fontSize: SPLASH_POOL_WIDTH * 0.07,
    color: colors.palette.yellowFCE,
    fontFamily: fonts.bold
  } as TextStyle,

  FlatListContentContainer: {
    marginHorizontal: 16,
    borderRadius: 12,
    overflow: 'hidden',
    backgroundColor: colors.sideDrawerContentBackgroundColorV2
  } as ViewStyle,

  LoaderContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle,

  SplashStatsButton: {
    backgroundColor: colors.palette.green0F,
    borderRadius: 12,
    height: 50,
    marginHorizontal: 16,
    alignItems: 'center',
    justifyContent: 'center'
  } as ViewStyle,

  SplashStatsButtonText: {
    color: colors.palette.white,
    fontSize: 16,
    fontFamily: fonts.medium
  } as TextStyle,

  HowItWorksContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    marginBottom: 16
  } as ViewStyle,

  RedirectionIcon: {
    backgroundColor: colors.sideDrawerHeaderBackgroundColorV2,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 10,
    height: 20,
    width: 20,
    transform: [{ rotate: '180deg' }]
  } as ViewStyle,

  HowItWorksText: {
    color: colors.palette.white,
    fontSize: 14,
    paddingVertical: 6,
    fontFamily: fonts.medium
  } as TextStyle

})
