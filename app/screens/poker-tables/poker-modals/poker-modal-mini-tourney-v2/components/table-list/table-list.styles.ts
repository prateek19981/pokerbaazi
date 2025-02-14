import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { MODAL_WIDTH } from '../../../constants'

export const ITEM_HEIGHT = 40

export const styles = StyleSheet.create({
  CardWrapper: {
    borderBottomWidth: 0.5,
    borderColor: colors.palette.grey34,
    flexDirection: 'row',
    height: ITEM_HEIGHT,
    width: MODAL_WIDTH,
    opacity: 1
  } as ViewStyle,

  DisabledCardWrapper: {
    borderBottomWidth: 0.5,
    borderColor: colors.palette.grey34,
    flexDirection: 'row',
    height: ITEM_HEIGHT,
    opacity: 0.5,
    width: MODAL_WIDTH
  } as ViewStyle,

  CardContainer: {
    flexDirection: 'row',
    height: 40
  } as ViewStyle,

  HeaderContainer: {
    flexDirection: 'row',
    height: ITEM_HEIGHT,
    backgroundColor: colors.palette.black11,
    justifyContent: 'center',
    alignItems: 'center',
    width: MODAL_WIDTH
  } as ViewStyle,

  ContentContainer: {
    flexGrow: 1,
    justifyContent: 'flex-start',
    paddingBottom: 35
  } as ViewStyle,

  TableCircle: {
    backgroundColor: colors.palette.black2A,
    borderRadius: 15,
    height: 18,
    width: 56,
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle,

  TablesTextContainer: {
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle,

  TableContentIcon: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 0.3
  } as ViewStyle,

  TableDetailsContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    flex: 0.3
  } as ViewStyle,

  TableDetailsContainerPlayers: {
    alignItems: 'center',
    justifyContent: 'center',
    flex: 0.2
  } as ViewStyle,

  TableDetailsContainerMinMax: {
    alignItems: 'center',
    justifyContent: 'center',
    flex: 0.4
  } as ViewStyle,

  TableDetails: {
    fontSize: 12,
    fontFamily: fonts.regular,
    color: colors.palette.white,
    lineHeight: 13
  } as TextStyle,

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

  MR5: {
    marginRight: 5,
    height: 12,
    width: 12
  } as ImageStyle,

  Flex01: {
    flex: 0.1
  } as ViewStyle,

  H30: {
    height: 30
  } as ViewStyle,

  EmptyList: {
    textAlign: 'left',
    fontFamily: fonts.regular,
    fontSize: 14,
    color: colors.palette.white,
    marginVertical: 30,
    marginHorizontal: 30
  } as TextStyle,

  ListContainer: {
    backgroundColor: colors.modalBackgroundColor
  } as ViewStyle,

  FlashListContentContainer: {
    paddingBottom: 30
  } as ViewStyle,

  TableHeaderText: {
    flex: 0.3,
    alignSelf: 'center',
    marginLeft: 18
  } as TextStyle,

  TableHeaderTextPlayers: {
    flex: 0.2,
    alignSelf: 'center'
    // marginLeft: 18,
  } as TextStyle,

  TableHeaderTextMinMax: {
    flex: 0.4,
    alignSelf: 'center',
    marginLeft: 18
  } as TextStyle

})
