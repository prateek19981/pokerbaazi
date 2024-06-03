import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { MODAL_WIDTH } from '../../../constants'
import { Device } from '@baazi-games/rn-utils-device'
import { ITEM_HEIGHT } from '../ranking-list-row/ranking-list-row.styles'

export const styles = StyleSheet.create({
  ListHeader: {
    flexDirection: 'row',
    height: 30,
    backgroundColor: colors.palette.black11,
    justifyContent: 'flex-start',
    alignItems: 'center',
    width: MODAL_WIDTH,
  } as ViewStyle,

  RankHeader: {
    flex: 0.15,
    justifyContent: 'center',
    alignItems: 'center',
    fontSize: 11,
    fontFamily: fonts.regular,
    color: colors.palette.white,
    textAlign: 'center',
  } as TextStyle,

  NameHeader: {
    flex: 0.55,
    paddingLeft: 10,
    justifyContent: 'center',
    fontSize: 11,
    fontFamily: fonts.regular,
    color: colors.palette.white,
  } as TextStyle,

  ChipHeader: {
    flex: 0.25,
    justifyContent: 'center',
    alignItems: 'center',
    fontSize: 11,
    fontFamily: fonts.regular,
    color: colors.palette.white,
    textAlign: 'center',
  } as TextStyle,

  HeaderText: {
    fontSize: 11,
    fontFamily: fonts.regular,
    lineHeight: 13,
    color: colors.palette.white,
  } as TextStyle,

  BountyHeader: {
    flex: 0.2,
    justifyContent: 'center',
    alignItems: 'center',
    fontSize: 11,
    fontFamily: fonts.regular,
    color: colors.palette.white,
    textAlign: 'center',

  } as ViewStyle,

  ListContainer: {
    backgroundColor: colors.modalBackgroundColor,
    paddingBottom: ITEM_HEIGHT
  } as ViewStyle,

  FlashListContentContainer: {
    paddingBottom: 30,
  } as ViewStyle,

  ListFooter: {
    height: 100,
    backgroundColor: colors.palette.black2F
  } as ViewStyle,

  RankLabel: {
    flex: 0.2,
    fontSize: 12,
    fontFamily: fonts.regular,
    color: colors.palette.white,
    textAlign: 'center',
  } as TextStyle,

  TableLabel: {
    flex: 0.1,
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle,

  TableLabelHitSlop: {
    top: 10,
    left: 10,
    bottom: 10,
    right: 10,
  },

  TableImageStyle: {
    width: 30,
    height: 30,
  } as ImageStyle,

  HighlightText: {
    color: colors.palette.yellow85
  } as TextStyle,

  BountyLabel: {
    flex: 0.2,
    fontSize: 12,
    fontFamily: fonts.regular,
    color: colors.palette.white,
    textAlign: 'center',
  } as TextStyle,

  UsernameLabel: {
    flex: 0.45,
    fontSize: 12,
    paddingLeft: 10,
    fontFamily: fonts.regular,
    color: colors.palette.white,
  } as TextStyle,

  WalletLabel: {
    flex: 0.25,
    fontSize: 12,
    fontFamily: fonts.regular,
    color: colors.palette.white,
    textAlign: 'center',
  } as TextStyle,

  SubContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    height: 40,
    borderBottomWidth: 0.5,
    borderBottomColor: colors.palette.black45,
    backgroundColor: colors.palette.black2F,
  } as ViewStyle,

  TACenter: {
    textAlign: 'center',
  } as ViewStyle,

  EmptyList: {
    textAlign: 'center',
    fontFamily: fonts.regular,
    fontSize: 14,
    color: colors.palette.white,
    marginVertical: 30,
    width: MODAL_WIDTH,
  } as ViewStyle,

  StickyContainer: {
    position: 'absolute',
    flex: 1,
    width: '100%',
    left: 0,
    bottom: 0,
    backgroundColor: colors.palette.blueAFF,
    paddingBottom: Device.insetBottom ? 10 : 0
  } as ViewStyle,
})
