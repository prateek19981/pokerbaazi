import { Dimensions, StyleSheet, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@utils'

const screen = Dimensions.get('window')

export const styles = StyleSheet.create({
  Container: { flex: 1, width: Device.screenWidth * 0.8, alignSelf: 'flex-end' },
  BgContainer: {
    flex: 1,
    paddingTop: Device.insetTop,
    backgroundColor: colors.palette.blue112,
    borderColor: colors.palette.black13,
    justifyContent: 'space-between',
  },
  GameResultContainer: {
    flex: 1,
  },
  HeaderContainer: {
    flexDirection: 'row',
    marginVertical: 10,
    justifyContent: 'center',
    alignItems: 'flex-start'
  },
  TopButtonIcon: {
    height: 20,
    width: 20,
    marginRight: 5,
  },
  HeaderText: {
    color: colors.palette.white,
    fontFamily: fonts.regular,
    fontSize: 16,
    textAlign: 'center',
  },
  AntiBankingTimeContainer: {
    marginVertical: 8,
    marginLeft: 10,
  },
  AntiBankingTimeText: {
    color: colors.palette.white,
    fontFamily: fonts.regular,
    fontSize: 10,
    lineHeight: 12,
  },
  ListHeaderContainer: {
    backgroundColor: colors.palette.black46,
    flexDirection: 'row',
    paddingHorizontal: 10,
    justifyContent: 'flex-start',
  },
  ListHeaderTextLeft: {
    color: colors.palette.white,
    fontFamily: fonts.regular,
    fontSize: 16,
    textAlign: 'left',
    marginLeft: 5,
  },
  ListHeaderTextRight: {
    color: colors.palette.white,
    fontFamily: fonts.regular,
    fontSize: 16,
    textAlign: 'center',
    marginLeft: 5,
  },
  EmptyGameResultLabel: {
    textAlign: 'center',
    color: colors.palette.white,
    fontFamily: fonts.regular,
    fontSize: 14,
    marginVertical: 20,
  },
  ContentListItem: {
    flexDirection: 'row',
    marginHorizontal: 10,
    justifyContent: 'space-between',
  } as ViewStyle,
  ContentItem: {
    flex: 1,
    marginVertical: 5,
    width: '50%',
  },
  ContentBuyin: {
    flex: 1,
    marginVertical: 5,
    width: '25%',
  },
  ContentListItemText: {
    color: colors.palette.white,
    fontFamily: fonts.regular,
    fontSize: 12,
    lineHeight: 14,
    textAlign: 'left',
    marginLeft: 5,
  },
  ContentTextForMe: {
    color: colors.palette.yellow85,
  },
  ContentListCenterItemText: {
    color: colors.palette.white,
    fontFamily: fonts.regular,
    fontSize: 12,
    lineHeight: 14,
    textAlign: 'center',
  },
  ContentListRightItemText: {
    color: colors.palette.white,
    fontFamily: fonts.regular,
    fontSize: 12,
    lineHeight: 14,
    textAlign: 'center',
  },
  PieChartDiscriptionText: {
    color: colors.palette.white,
    fontFamily: fonts.regular,
    fontSize: 11,
  },
  HandsPlayedText: {
    color: colors.palette.white,
    fontFamily: fonts.regular,
    fontSize: 14,
  },
  Gauge: {
    position: 'absolute',
    width: 68 * 2,
    height: 68 * 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  GaugeText: {
    textAlign: 'center',
    color: colors.palette.white,
    fontFamily: fonts.regular,
    fontSize: 19,
  },
  ContentPlayer: {
    flex: 1,
    marginVertical: 5,
    width: '50%',
    justifyContent: 'flex-start',
  },
  PlayerBuyin: {
    flex: 1,
    marginVertical: 5,
    width: '20%',
  },
  FlatList: {
    marginVertical: 10,
    flex: 1,
  },
  FlatListContainer: {
    flex: 1,
  },
  FlatListSeparator: {
    width: '100%',
    height: 1,
    backgroundColor: colors.palette.black45,
  },
  ListHeader: {
    flex: 1,
    marginVertical: 5,
  },
  Session: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginHorizontal: 10,
    marginVertical: 5,
  },
  SVG: {
    height: 120,
    width: 140,
    justifyContent: 'center',
    alignItems: 'center',
  },
  CheckBox: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginHorizontal: 40,
  },
  FlopSeenInfoContainer: {
    marginLeft: 10,
  },
  SB: {
    flexDirection: 'row',
    marginVertical: 7,
  },
  ContentSB: {
    width: 11,
    height: 11,
    backgroundColor: colors.palette.green8B,
    marginRight: 5,
  },
  ContentBB: {
    width: 11,
    height: 11,
    backgroundColor: colors.palette.orange43,
    marginRight: 5,
  },
  ContentOthers: {
    width: 11,
    height: 11,
    backgroundColor: colors.palette.red4E,
    marginRight: 5,
  },
  HandsWonInfoContainer: {
    marginRight: -10,
  },
  HandsPlayed: {
    marginBottom: 20,
    marginTop: 20,
    marginLeft: 40,
  },
  LoaderContainer: {
    justifyContent: 'center',
    position: 'absolute',
    alignItems: 'center',
    top: 0,
    bottom: 0,
    left: 0,
    right: 0,
  },
  PlayerStatsContainer: {
    height: 280,
    justifyContent: 'center'
  },
  NoDataText: {
    color: colors.palette.white,
    fontFamily: fonts.regular,
    fontSize: 14,
    textAlign: 'center',
  },
})
