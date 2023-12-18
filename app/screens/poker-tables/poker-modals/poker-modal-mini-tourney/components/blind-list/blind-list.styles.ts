import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { MODAL_WIDTH } from '../../../constants'

export const ITEM_HEIGHT = 40

export const styles = StyleSheet.create({
  ListHeader: {
    height: 30,
    backgroundColor: colors.palette.black11,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    width: MODAL_WIDTH,
  } as ViewStyle,

  HeaderText: {
    fontSize: 11,
    fontFamily: fonts.regular,
    lineHeight: 13,
    color: colors.palette.white,
    textAlign: 'center',
  } as TextStyle,

  LevelHeader: {
    flex: 0.25,
    justifyContent: 'center',
    alignItems: 'center',
  } as ViewStyle,

  BlindsHeader: {
    flex: 0.35,
    justifyContent: 'center',
    alignItems: 'center',
  } as ViewStyle,

  AnteHeader: {
    flex: 0.2,
    justifyContent: 'center',
    alignItems: 'center',
  } as ViewStyle,

  MinsHeader: {
    flex: 0.2,
    justifyContent: 'center',
    alignItems: 'center',
  } as ViewStyle,

  ListContainer: {
    backgroundColor: colors.modalBackgroundColor,
  } as ViewStyle,

  FlashListContentContainer: {
    paddingBottom: 30,
  } as ViewStyle,

  ListText: {
    fontSize: 12,
    fontFamily: fonts.regular,
    lineHeight: 14,
    color: colors.palette.white,
  } as TextStyle,

  AnteLabel: {
    flex: 0.2,
    fontSize: 12,
    fontFamily: fonts.regular,
    lineHeight: 14,
    color: colors.palette.white,
    textAlign: 'center',
  } as TextStyle,

  PeriodLabel: {
    flex: 0.2,
    fontSize: 12,
    fontFamily: fonts.regular,
    lineHeight: 14,
    color: colors.palette.white,
    textAlign: 'center',
  } as TextStyle,

  SmallBlindLabel: {
    flex: 0.35,
    fontSize: 12,
    fontFamily: fonts.regular,
    lineHeight: 14,
    color: colors.palette.white,
    textAlign: 'center',
  } as TextStyle,

  LevelLabel: {
    flex: 0.25,
    fontSize: 12,
    fontFamily: fonts.regular,
    lineHeight: 14,
    color: colors.palette.white,
    textAlign: 'center',
  } as TextStyle,

  SubContainer: {
    flexDirection: 'row',
    height: ITEM_HEIGHT,
    borderBottomWidth: 0.5,
    borderBottomColor: colors.palette.grey34,
    justifyContent: 'center',
    alignItems: 'center',
    width: MODAL_WIDTH,
  } as ViewStyle,

  PB35: {
    paddingBottom: 35,
  } as ViewStyle,

  TACenter: {
    textAlign: 'center',
  } as TextStyle,

  EmptyList: {
    textAlign: 'center',
    fontFamily: fonts.regular,
    fontSize: 14,
    color: colors.palette.white,
    marginVertical: 30,
  } as TextStyle,

  HighlightText: {
    color: colors.palette.yellow85
  } as TextStyle,
})
