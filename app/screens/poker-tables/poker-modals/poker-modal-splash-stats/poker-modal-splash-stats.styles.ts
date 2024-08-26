import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'

import { colors, fonts } from '@theme'
import { Device } from '@utils'

import { Z_INDEX_MODALS } from '../../poker-table-view/poker-table-view.config'
import { MODAL_WIDTH } from '../constants'

const ListContentHeight = 44
const ListContentMargin = 20

export const styles = StyleSheet.create({

  Container: {
    flex: 1,
    width: MODAL_WIDTH,
    alignSelf: 'flex-end',
    backgroundColor: colors.sideDrawerBackgroundColorV2,
    justifyContent: 'space-between',
  } as ViewStyle,

  Modal: {
    zIndex: Z_INDEX_MODALS.STATS
  } as ViewStyle,

  StatsContainer: {
    flex: 1,
    paddingBottom: Device.insetBottom || 10,
  } as ViewStyle,

  StatsHeaderContainer: {
    paddingTop: (Device.statusBarHeight || 10) + 12,
    paddingBottom: 12,
    backgroundColor: colors.sideDrawerHeaderBackgroundColorV2,
    justifyContent: 'center',
    alignItems: 'center',
  } as ViewStyle,

  StatsHeaderInfoContainer: {
    backgroundColor: colors.palette.whiteO1,
    flexDirection: 'row',
    padding: 8,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  } as ViewStyle,

  StatsHeaderText: {
    fontSize: 15,
    marginLeft: 18,
    marginVertical: 12,
    fontFamily: fonts.semibold,
    color: colors.palette.white,
  } as TextStyle,

  StatsHeaderGameTypeTextContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 18,
    paddingVertical: 4,
    borderRadius: 3,
  } as ViewStyle,

  StatsHeaderGameTypeText: {
    fontSize: 10,
    color: colors.palette.white,
    fontFamily: fonts.bold,
  } as TextStyle,

  StatsHeaderGameStakeContainer: {
    flexDirection: 'row',
    marginLeft: 8,
    justifyContent: 'center',
    alignItems: 'center',
  } as ViewStyle,

  StatsHeaderGameStakesIcon: {
    height: 16,
    width: 16,
    marginRight: 5,
  } as ImageStyle,

  StatsHeaderGameStakes: {
    fontSize: 13,
    fontFamily: fonts.medium,
    color: colors.palette.white,
  } as TextStyle,

  ListSeparator: {
    height: 1,
    width: '90%',
    alignSelf: 'center',
    backgroundColor: colors.modalListSeparatorColorV2,
  } as ViewStyle,

  ContentListHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: colors.modalListHeaderBackgroundColorV2,
    paddingHorizontal: ListContentMargin,
    height: ListContentHeight,
  } as ViewStyle,

  ContentListHeaderText: {
    color: colors.palette.greyA6A,
    fontFamily: fonts.medium,
    fontSize: 14,
  } as TextStyle,

  ContentListItem: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: ListContentMargin,
    height: ListContentHeight,
  } as ViewStyle,

  ContentItem: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  } as ViewStyle,

  ChipStyle: {
    width: 16,
    height: 16,
    marginRight: 10,
  },

  ContentListItemText: {
    color: colors.palette.white,
    fontFamily: fonts.semibold,
    fontSize: 14,
  } as TextStyle,

  Divider: {
    width: 1,
    height: '80%',
    backgroundColor: colors.palette.black25,
  } as ViewStyle,

  ContentListAmount: {
    color: colors.palette.orangeE9C
  } as TextStyle,

  ContentListRank: {
    color: colors.palette.green11B
  } as TextStyle,

  FlatList: {
    // backgroundColor: 'red',
  } as ViewStyle,

  FlatListContentContainer: {
    marginHorizontal: 16,
    borderRadius: 12,
    overflow: 'hidden',
    backgroundColor: colors.modalContentBackgroundColorV2,
    borderWidth: 1,
    borderColor: colors.modalListBorderColorV2,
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
    fontFamily: fonts.medium,
  } as TextStyle,

  HowItWorksContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    marginBottom: 16,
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
    fontFamily: fonts.medium,
  } as TextStyle,

})
