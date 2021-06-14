import { Dimensions, StatusBar, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@utils'
import { Z_INDEX_MODALS } from '../poker-table-view/poker-table-view.config'

export const styles = StyleSheet.create({
  Container: {
    flex: 1,
    width: Device.screenWidth * 0.8,
    paddingTop: (Device.isAndroid ? (Device.insetTop ? Device.insetTop : StatusBar.currentHeight) : Device.insetTop) / 2,
    paddingBottom: Device.insetBottom / 3,
    alignSelf: 'flex-end',
    borderColor: colors.palette.black13,
    backgroundColor: colors.palette.blue112,
    justifyContent: 'space-between',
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

  AntiBankingTimeText: {
    color: colors.palette.white,
    fontFamily: fonts.regular,
    fontSize: 11,
    lineHeight: 12,
    marginVertical: 8,
    marginLeft: 10,
  } as TextStyle,

  ListHeaderContainer: {
    backgroundColor: colors.palette.black46,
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
    // marginVertical: 8,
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
    marginTop: 15,
  } as TextStyle,

  EmptyGameResultLabel: {
    textAlign: 'center',
    color: colors.palette.white,
    fontFamily: fonts.regular,
    fontSize: 14,
    marginVertical: 20,
  } as TextStyle,

  ContentListItem: {
    flexDirection: 'row',
    marginHorizontal: 10,
    // justifyContent: 'flex-start',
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
    fontFamily: fonts.regular,
    fontSize: 13,
    lineHeight: 20,
    textAlign: 'right',
    marginRight: 10,
    width: '30%',
  } as TextStyle,

  ContentListRightItemTextRed: {
    color: colors.palette.redE85,
  } as ViewStyle,

  PieChartDiscriptionText: {
    color: colors.palette.white,
    fontFamily: fonts.regular,
    fontSize: 11,
  } as TextStyle,

  HandsPlayedText: {
    color: colors.palette.white,
    fontFamily: fonts.regular,
    fontSize: 14,
    marginVertical: 20,
    marginLeft: 40,
  } as TextStyle,

  Gauge: {
    position: 'absolute',
    width: 68 * 2,
    height: 68 * 2,
    alignItems: 'center',
    justifyContent: 'center',
  } as ViewStyle,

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
    height: 0.5,
    backgroundColor: colors.palette.black45,
  } as ViewStyle,

  Session: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginHorizontal: 10,
    marginVertical: 15,
  } as ViewStyle,

  CheckBox: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginHorizontal: 40,
    flexWrap: 'wrap',
    // backgroundColor: 'red',
  } as ViewStyle,

  SB: {
    flexDirection: 'row',
    marginVertical: 7,
    alignItems: 'center',
    width: 100,
  } as ViewStyle,

  ContentSB: {
    width: 11,
    height: 11,
    backgroundColor: colors.palette.green8B,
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

  HandsWonInfoContainer: {
    marginRight: -10,
  } as ViewStyle,

  LoaderContainer: {
    position: 'absolute',
    alignSelf: 'center',
    top: 40,
    bottom: 0,
    left: 0,
    right: 0,
  } as ViewStyle,

  NoDataText: {
    color: colors.palette.white,
    fontFamily: fonts.regular,
    fontSize: 14,
    textAlign: 'center',
  } as TextStyle,

  NoDataTextContainer: {
    flex: 1,
    justifyContent: 'center'
  } as ViewStyle,

  MR30: {
    marginLeft: 30
  } as ViewStyle,

  PV8: {
    paddingVertical: 8
  } as ViewStyle,

  MV10: {
    marginVertical: 10,
  } as ViewStyle,

})
