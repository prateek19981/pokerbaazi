import { ImageStyle, StatusBar, StyleSheet, TextStyle, ViewStyle } from 'react-native'

import { colors, fonts } from '@theme'
import { Device } from '@utils'
import { MODAL_WIDTH } from '../../../poker-modals/constants'
import { Z_INDEX_MODALS } from '../../poker-table-view-ofc.config'

export const styles = StyleSheet.create({
  Container: {
    flex: 1,
    width: MODAL_WIDTH,
    paddingTop: (Device.isAndroid ? (Device.insetTop ? Device.insetTop : StatusBar.currentHeight) : Device.insetTop || 4) / 2,
    paddingBottom: Device.insetBottom / 3,
    alignSelf: 'flex-end',
    backgroundColor: colors.modalBackgroundColor,
    justifyContent: 'space-between',
  } as ViewStyle,

  EmptyStatsContainer: {
    height: 250
  } as ViewStyle,

  Modal: {
    zIndex: Z_INDEX_MODALS.STATS
  } as ViewStyle,

  StatsContainer: {
    flex: 1
  } as ViewStyle,

  GameResultContainer: {
    flex: 1,
  } as ViewStyle,

  HeaderContainer: {
    flexDirection: 'row',
    marginBottom: 10,
    justifyContent: 'center',
    alignItems: 'center',
  } as ViewStyle,

  StatsIcon: {
    height: 40,
    width: 40,
    marginRight: 5,
  } as ViewStyle,

  HeaderText: {
    color: colors.palette.white,
    fontFamily: fonts.regular,
    fontSize: 18,
    textAlign: 'center',
    marginLeft: 6,
  } as TextStyle,

  PlayerCountText: {
    color: colors.palette.white,
    fontFamily: fonts.regular,
    fontSize: 16,
    textAlign: 'center',
    marginLeft: 6,
  } as TextStyle,

  PlayerCountContainer: {
    position: 'absolute',
    right: 14,
    flexDirection: 'row',
    alignItems: 'center',
    alignContent: 'center',
    alignSelf: 'center',
    justifyContent: 'center',
  } as ViewStyle,

  Icon: {
    width: 12,
    height: 12,
    resizeMode: 'contain'
  } as ImageStyle,

  AntiBankingTimeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 6,
    marginHorizontal: 10,
  } as ViewStyle,

  AntiBankingTimeText: {
    color: colors.palette.white,
    fontFamily: fonts.regular,
    fontSize: 11,
    lineHeight: 12,
  } as TextStyle,

  InfoIconContainerHitSlop: {
    right: 10,
    bottom: 10,
    top: 10
  },

  ListHeaderContainer: {
    backgroundColor: colors.modalHeaderBackgroundColor,
    flexDirection: 'row',
    paddingHorizontal: 10,
    justifyContent: 'space-around',
    alignItems: 'center',
  } as ViewStyle,

  ListHeaderTextLeft: {
    width: '40%',
    color: colors.palette.white,
    fontFamily: fonts.regular,
    fontSize: 13,
    textAlign: 'left',
    marginLeft: 0,
  } as TextStyle,

  ListHeaderTextRight: {
    color: colors.palette.white,
    fontFamily: fonts.regular,
    fontSize: 13,
    textAlign: 'right',
    width: '30%',
  } as TextStyle,

  ListHeaderTextCenter: {
    color: colors.palette.white,
    fontFamily: fonts.regular,
    fontSize: 13,
    textAlign: 'center',
    marginLeft: 0,
    marginVertical: 8
  } as TextStyle,

  HelperText: {
    color: colors.palette.grey97,
    fontFamily: fonts.regular,
    fontSize: 12,
    textAlign: 'center',
    marginTop: 8,
  } as TextStyle,

  ContentListItem: {
    flexDirection: 'row',
    marginHorizontal: 10,
    alignItems: 'center'
  } as ViewStyle,

  ContentListItemText: {
    color: colors.palette.white,
    fontFamily: fonts.regular,
    fontSize: 13,
    lineHeight: 20,
    textAlign: 'left',
    marginVertical: 10,
    width: '40%'
  } as TextStyle,

  ContentTextForMe: {
    color: colors.palette.yellow85,
  } as ViewStyle,

  ContentListCenterItemText: {
    color: colors.palette.white,
    fontFamily: fonts.regular,
    fontSize: 13,
    lineHeight: 20,
    textAlign: 'right',
    width: '30%'
  } as TextStyle,

  ContentListRightItemText: {
    color: colors.palette.green11B,
    fontFamily: fonts.medium,
    fontSize: 13,
    lineHeight: 20,
    textAlign: 'right',
    marginRight: 10,
    width: '30%',
  } as TextStyle,

  ContentListRightItemTextRed: {
    color: colors.palette.redE85,
  } as ViewStyle,

  PieChartDescriptionText: {
    color: colors.palette.white,
    fontFamily: fonts.regular,
    fontSize: 10,
  } as TextStyle,

  HandsPlayedText: {
    color: colors.palette.white,
    fontFamily: fonts.regular,
    fontSize: 13,
    marginTop: 4,
  } as TextStyle,

  GaugeText: {
    textAlign: 'center',
    color: colors.palette.white,
    fontFamily: fonts.regular,
    fontSize: 19,
  } as TextStyle,

  FlatList: {
    marginVertical: 0,
    flex: 1,
  } as ViewStyle,

  FlatListSeparator: {
    width: '100%',
    height: 1,
    backgroundColor: colors.palette.grey34,
  } as ViewStyle,

  Session: {
    flexDirection: 'row',
    marginLeft: 16,
    marginVertical: 5,
  } as ViewStyle,

  CheckBox: {
    marginLeft: 20,
    justifyContent: 'center'
  } as ViewStyle,

  SB: {
    flexDirection: 'row',
    marginVertical: 5,
    alignItems: 'center',
  } as ViewStyle,

  ContentSB: {
    width: 11,
    height: 11,
    marginRight: 5,
  } as ViewStyle,

  ContentBB: {
    width: 11,
    height: 11,
    backgroundColor: colors.palette.orange43,
    marginRight: 5,
  } as ViewStyle,

  ContentOthers: {
    width: 11,
    height: 11,
    backgroundColor: colors.palette.red4E,
    marginRight: 5,
  } as ViewStyle,

  PV8: {
    paddingVertical: 8
  } as ViewStyle,

  MV10: {
    marginVertical: 10,
  } as ViewStyle,

  SessionStatsContainer: {},

  PieChartContainer: {
    width: 110,
    height: 110,
    alignItems: 'center',
    justifyContent: 'center'
  },

  OuterRingImage: {
    width: '100%',
    height: '100%',
    position: 'absolute',
    resizeMode: 'contain'
  },

  LoaderContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle,

  BadBeatContainer: {
    // backgroundColor: 'red',
    paddingVertical: 20,
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle,

  LabelContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 4,
  } as ViewStyle,

  RunMeterLabel: {
    font: fonts.regular,
    fontSize: 12,
    color: colors.palette.grey9A,
    marginHorizontal: 4,
  } as TextStyle

})
