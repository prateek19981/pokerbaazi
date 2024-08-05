import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'

import { colors, fonts } from '@theme'
import { Device } from '@utils'

import { MODAL_WIDTH } from '../constants'
import { Z_INDEX_MODALS } from '../../poker-table-view/poker-table-view.config'

export const USER_ITEM_HEIGHT = 47
export const DIVIDER_HEIGHT = 1
export const LIST_ITEM_HEIGHT = USER_ITEM_HEIGHT + DIVIDER_HEIGHT

export const styles = StyleSheet.create({
  Modal: {
    zIndex: Z_INDEX_MODALS.CHAT
  } as ViewStyle,

  MainContainer: {
    width: MODAL_WIDTH,
    backgroundColor: colors.sideDrawerHeaderBackgroundColorV2,
    height: Device.screenHeight
  } as ViewStyle,

  ModalContainer: {
    height: Device.screenHeight,
    width: MODAL_WIDTH,
    alignSelf: 'flex-end'
  } as ViewStyle,

  LeaderboardContainer: {
    flex: 1,
    marginTop: Device.tableTabsTop
  } as ViewStyle,

  LoaderContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle,

  HeaderContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingBottom: 16
  } as ViewStyle,

  HeaderSubContainer: {
    flexDirection: 'row',
    alignItems: 'center'
  } as ViewStyle,

  HeaderImage: {
    height: 24,
    width: 24
  } as ImageStyle,

  HeaderTitleText: {
    fontSize: 16,
    color: colors.palette.white,
    fontFamily: fonts.medium,
    marginLeft: 8
  } as TextStyle,

  LeaderboardTagContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 20
  } as ViewStyle,

  TagDot: {
    height: 8,
    width: 8,
    backgroundColor: colors.palette.green2CB_28,
    borderRadius: 5,
    alignItems: 'center',
    justifyContent: 'center'
  } as ViewStyle,

  TagDotInner: {
    height: 4,
    width: 4,
    backgroundColor: colors.palette.green2CB,
    borderRadius: 5
  } as ViewStyle,

  TagText: {
    fontSize: 10,
    marginHorizontal: 2,
    color: colors.palette.white
  } as ViewStyle,

  TabsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  } as ViewStyle,

  TabItemContainer: {
    flex: 1,
    paddingBottom: 8,
    alignItems: 'center'
  } as ViewStyle,

  TabTitle: {
    fontSize: 12,
    color: colors.palette.white
  } as TextStyle,

  TabBottomBar: {
    position: 'absolute',
    bottom: 0,
    height: 3,
    width: '50%',
    backgroundColor: colors.palette.blue33A,
    borderTopLeftRadius: 4,
    borderTopRightRadius: 4,
    marginTop: 4
  } as ViewStyle,

  LeaderboardDetailsContainer: {
    backgroundColor: colors.sideDrawerBackgroundColorV2,
    padding: 16,
  } as ViewStyle,

  LeaderboardNameContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  } as ViewStyle,

  LeaderboardName: {
    fontSize: 12,
    fontFamily: fonts.medium,
    color: colors.palette.white
  } as TextStyle,

  ArrowButton: {
    borderRadius: 15,
    backgroundColor: colors.palette.black252,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 5
  } as ViewStyle,

  LeaderboardTileContainer: {
    backgroundColor: colors.palette.blueE2C,
    borderRadius: 12,
    marginTop: 12
  } as ViewStyle,

  LeaderboardStakeContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 8
  } as ViewStyle,

  StakeContainer: {
    alignItems: 'center',
    flexDirection: 'row',
    paddingVertical: 3
  } as ViewStyle,

  CoinIcon: {
    width: 16,
    height: 16
  } as ImageStyle,

  StakeText: {
    fontSize: 11,
    color: colors.palette.white,
    fontFamily: fonts.medium,
    marginLeft: 5,
  } as TextStyle,

  TimeContainer: {
    flexDirection: 'row',
    backgroundColor: colors.palette.red4C33,
    borderRadius: 6,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 8,
    paddingVertical: 5,
  } as ViewStyle,

  TimeLabel: {
    fontSize: 9,
    fontFamily: fonts.medium,
    color: colors.palette.white,
    marginLeft: 5
  } as TextStyle,

  TimeValue: {
    fontSize: 9,
    fontFamily: fonts.bold,
    color: colors.palette.red4C,
    marginLeft: 5,
    minWidth: 44
  } as TextStyle,

  LeaderboardDetailsBottomContainer: {
    backgroundColor: colors.palette.black252,
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  } as ViewStyle,

  LeaderboardDetailsItemBottomContainer: {
    flexDirection: 'row',
    flex: 1
  } as ViewStyle,

  BottomIcon: {
    width: 32,
    height: 32
  } as ImageStyle,

  BottomItemTextContainer: {
    marginLeft: 8
  } as ImageStyle,

  BottomItemLabel: {
    fontSize: 10,
    fontFamily: fonts.medium,
    color: colors.palette.greyBA1,
    marginLeft: 5
  } as TextStyle,

  BottomItemValue: {
    fontSize: 14,
    fontFamily: fonts.bold,
    color: colors.palette.yellow366,
    marginLeft: 5
  } as TextStyle,

  StandingLabel: {
    fontSize: 12,
    fontFamily: fonts.medium,
    color: colors.palette.white,
    marginTop: 20,
    marginLeft: 5
  } as TextStyle,

  RankingHeaderContainer: {
    flexDirection: 'row',
    padding: 10,
    backgroundColor: colors.palette.black252
  } as TextStyle,

  RankListItemContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    borderWidth: 1,
    borderColor: colors.palette.transparent,
    height: USER_ITEM_HEIGHT
  } as TextStyle,

  CurrentUserListItemContainer: {
    overflow:'hidden',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    borderRadius: 8,
    borderColor: colors.palette.blue33A,
    borderWidth: 1,
    backgroundColor: colors.palette.blue322,
    height: USER_ITEM_HEIGHT
  } as TextStyle,

  CurrentUserListItemDisabledContainer: {
    overflow:'hidden',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    borderRadius: 8,
    borderColor: colors.palette.grey676,
    borderWidth: 1,
    backgroundColor: colors.palette.blue322,
    height: USER_ITEM_HEIGHT
  } as TextStyle,

  UserListContainer: {
    flex: 1,
    paddingBottom: 20,
    overflow: 'hidden',
    backgroundColor: colors.palette.blueE2C
  } as ViewStyle,

  UserListScrollView: {
    borderRadius: 8,
    overflow: 'hidden',
    marginBottom: 2,
    backgroundColor: colors.palette.blueE2C
  } as ViewStyle,

  UserListScrollContainer: {
    paddingBottom: 100,
  } as ViewStyle,

  UserStickyTile: {
    position :'absolute',
    left:0,
    right:0,
    bottom: 20,
    backgroundColor: colors.palette.blueE2C
  } as ViewStyle,

  RankColumn: {
    flex: 1.5,
    color: colors.palette.greyBA1,
    fontSize: 11,
    fontFamily: fonts.medium,
    flexDirection: 'row',
  } as TextStyle,

  RankColumnValue: {
    flex: 1.5,
    color: colors.palette.white,
    fontSize: 11,
    fontFamily: fonts.medium,
    flexDirection: 'row',
  } as TextStyle,

  YouTagContainer: {
    backgroundColor: colors.palette.black292,
    marginHorizontal: 6,
    paddingHorizontal: 4,
    paddingVertical: 1,
    borderRadius: 5
  } as ViewStyle,

  YouTag: {
    fontSize: 9,
    fontFamily: fonts.medium,
    color: colors.palette.white,

  } as TextStyle,

  RankStatusColumn: {
    flex: 1,
    color: colors.palette.greyBA1,
    fontSize: 11,
    fontFamily: fonts.medium,
    alignItems: 'center',
    justifyContent:'center'
  } as TextStyle,

  RankStatus: {
    color: colors.palette.greyBA1,
    fontSize: 11,
    fontFamily: fonts.medium,
    flexDirection: 'row',
  } as TextStyle,

  UsernameColumn: {
    flex: 3,
    color: colors.palette.greyBA1,
    fontSize: 11,
    fontFamily: fonts.medium,
    flexDirection: 'row',
    alignItems: 'center',
  } as TextStyle,

  UsernameColumnValue: {
    color: colors.palette.white,
    fontSize: 11,
    fontFamily: fonts.medium,
    flexShrink: 1
  } as TextStyle,

  PrizeColumn: {
    flex: 1.5,
    color: colors.palette.green2CB,
    fontSize: 11,
    fontFamily: fonts.medium
  } as TextStyle,

  ListItemDivider: {
    height: DIVIDER_HEIGHT,
    marginHorizontal: 24,
    backgroundColor: colors.palette.white008
  } as TextStyle,

  UserHighlightContainer: {
    flexDirection:'row',
    zIndex:-1,
    position: 'absolute',
    top: -10,
    bottom: -10,
    width: 50,
  } as ViewStyle,

  UserHighlight1 : {
    backgroundColor:colors.palette.greyD9T20,
    height:'100%',
    width: 10
  } as ViewStyle,

  UserHighlight2 : {
    backgroundColor:colors.palette.greyD9T20,
    height:'100%',
    width: 3,
    marginLeft: 2
  } as ViewStyle

})
