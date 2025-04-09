import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { TOURNEY_MODAL_WIDTH } from '../../../constants'

export const ITEM_HEIGHT = 40
const TABLE_ICON_WIDTH = 50
const TABLE_PADDING_LEFT = 20
const TABLE_WIDTH = TABLE_ICON_WIDTH + TABLE_PADDING_LEFT

const PLAYERS_WIDTH = 65
const PLAYER_PADDING_LEFT = 20
const ARROW_WIDTH = 36

export const styles = StyleSheet.create({

  // HEADER Styles Start
  HeaderContainer: {
    flexDirection: 'row',
    height: 30,
    backgroundColor: colors.sideDrawerHeaderBackgroundColorV2,
    justifyContent: 'center',
    alignItems: 'center',
    width: TOURNEY_MODAL_WIDTH
  } as ViewStyle,

  TableHeaderText: {
    fontSize: 11,
    fontFamily: fonts.medium,
    color: colors.palette.greyb3,
    textAlign: 'left'
  } as TextStyle,

  TableHeaderTextTable: {
    width: TABLE_WIDTH,
    paddingLeft: TABLE_PADDING_LEFT
  } as TextStyle,

  TableHeaderTextPlayers: {
    width: PLAYERS_WIDTH,
    marginLeft: PLAYER_PADDING_LEFT
  } as TextStyle,

  TableHeaderTextMinMax: {
    flex: 1,
    paddingLeft: 4,
    textAlign: 'left'
  } as TextStyle,

  TableHeaderTextArrow: {
    width: ARROW_WIDTH
  } as TextStyle,
  // HEADER Styles End

  CardWrapper: {
    flexDirection: 'row',
    height: ITEM_HEIGHT,
    width: TOURNEY_MODAL_WIDTH,
    opacity: 1,
    alignItems: 'center',
    justifyContent: 'center'
  } as ViewStyle,

  DisabledCardWrapper: {
    flexDirection: 'row',
    height: ITEM_HEIGHT,
    width: TOURNEY_MODAL_WIDTH,
    opacity: 0.5,
    alignItems: 'center',
    justifyContent: 'center'
  } as ViewStyle,

  TableCircle: {
    backgroundColor: colors.palette.green0F,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: colors.palette.green4E,
    height: 24,
    width: TABLE_ICON_WIDTH,
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle,

  TableDetailsText: {
    fontSize: 12,
    textAlign: 'center',
    fontFamily: fonts.medium,
    color: colors.palette.white
  } as TextStyle,

  TableNumberText: {
    fontSize: 9,
    fontFamily: fonts.regular,
    color: colors.palette.white
  } as TextStyle,

  TablesTextContainer: {
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle,

  TableDetailsContainerTable: {
    alignItems: 'center',
    justifyContent: 'center',
    width: TABLE_WIDTH,
    paddingLeft: TABLE_PADDING_LEFT,
    flexDirection: 'row',
    height: ITEM_HEIGHT
  } as ViewStyle,

  TableDetailsContainerPlayers: {
    alignItems: 'center',
    marginLeft: PLAYER_PADDING_LEFT,
    width: PLAYERS_WIDTH,
    height: ITEM_HEIGHT,
    flexDirection: 'row'
  } as ViewStyle,

  TableDetailsContainerMinMax: {
    alignItems: 'center',
    paddingLeft: 4,
    justifyContent: 'flex-start',
    flex: 1,
    height: ITEM_HEIGHT,
    flexDirection: 'row'
  } as ViewStyle,

  TableDetailsContainerArrow: {
    alignItems: 'center',
    justifyContent: 'center',
    width: ARROW_WIDTH,
    height: ITEM_HEIGHT,
    flexDirection: 'row'
  } as ViewStyle,

  PlayerIcon: {
    width: 14,
    height: 14,
    marginRight: 3
  } as ImageStyle,

  ChipIcon: {
    marginRight: 3,
    height: 12,
    width: 12
  } as ImageStyle,

  AmountBB: {
    fontSize: 9
  } as TextStyle,

  TableDetailsValues: {
    fontSize: 12,
    fontFamily: fonts.regular,
    color: colors.palette.white
  } as ViewStyle,

  Arrow: {
    color: colors.palette.white,
    borderTopWidth: 0,
    borderRightWidth: 1,
    borderBottomWidth: 1,
    borderLeftWidth: 0,
    padding: 3,
    transform: [{ rotate: '-45deg' }],
    borderBottomColor: colors.palette.white,
    borderRightColor: colors.palette.white
  } as ViewStyle,

  Container: {
    flex: 1
  } as ViewStyle,

  EmptyListContainer: {
    width: TOURNEY_MODAL_WIDTH,
    flex: 1,
    backgroundColor: colors.sideDrawerContentBackgroundColorV2,
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 50
  } as ViewStyle,

  ListContainer: {
    backgroundColor: colors.sideDrawerContentBackgroundColorV2
  } as ViewStyle,

  FlashListContentContainer: {
    paddingBottom: 30
  } as ViewStyle,

  ItemSeparator: {
    backgroundColor: colors.palette.white008,
    height: 1,
    width: TOURNEY_MODAL_WIDTH - 24,
    marginLeft: 12
  } as ViewStyle

})
