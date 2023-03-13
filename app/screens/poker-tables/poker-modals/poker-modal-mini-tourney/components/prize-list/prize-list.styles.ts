import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { MODAL_WIDTH } from '../../../constants'

export const ITEM_HEIGHT = 40

export const styles = StyleSheet.create({
  CardWrapper: {
    flexDirection: 'row',
    height: ITEM_HEIGHT,
    backgroundColor: colors.palette.black2D,
    justifyContent: 'center',
    alignItems: 'center',
    borderBottomWidth: 0.5,
    borderColor: colors.palette.black45,
    width: MODAL_WIDTH,
  } as ViewStyle,

  HeaderContainer: {
    flexDirection: 'row',
    height: ITEM_HEIGHT,
    backgroundColor: colors.palette.black46,
    alignItems: 'center',
    justifyContent: 'center',
    width: MODAL_WIDTH,
  } as ViewStyle,

  TableDetails: {
    flex: 1,
    fontSize: 12,
    fontFamily: fonts.regular,
    color: colors.palette.white,
    textAlign: 'center',
  } as TextStyle,

  H30: {
    height: 30,
  } as ViewStyle,

  EmptyListContainer: {
    width: MODAL_WIDTH,
    flex: 1,
    backgroundColor: colors.palette.black2F,
    alignItems: 'center',
    justifyContent: 'center',
    paddingBottom: 100
  } as ViewStyle,

  EmptyListText: {
    fontFamily: fonts.regular,
    fontSize: 14,
    color: colors.palette.white,
  } as TextStyle,

  ListContainer: {
    flex: 1,
    backgroundColor: colors.palette.black2F,
  } as ViewStyle,

  FlatListContentContainer: {
    paddingBottom: 100,
  } as ViewStyle,
})
