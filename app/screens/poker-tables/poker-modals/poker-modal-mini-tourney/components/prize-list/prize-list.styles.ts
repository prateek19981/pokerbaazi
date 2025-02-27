import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { MODAL_WIDTH } from '../../../constants'
import { Device } from '@utils'

export const ITEM_HEIGHT = 40

export const styles = StyleSheet.create({
  CardWrapper: {
    flex: 1,
    flexDirection: 'row',
    height: ITEM_HEIGHT,
    backgroundColor: colors.modalBackgroundColor,
    justifyContent: 'flex-start',
    alignItems: 'center',
    borderBottomWidth: 0.5,
    borderColor: colors.palette.grey34,
    paddingHorizontal: Device.horizontalScale(20)
  } as ViewStyle,

  HeaderContainer: {
    flexDirection: 'row',
    height: ITEM_HEIGHT,
    backgroundColor: colors.palette.black11,
    alignItems: 'center',
    justifyContent: 'flex-start',
    paddingRight: Device.horizontalScale(16),
    paddingLeft: Device.horizontalScale(20)
  } as ViewStyle,

  TableDetailsRank: {
    flex: 0.5,
    fontSize: 12,
    fontFamily: fonts.regular,
    color: colors.palette.white,
    paddingLeft: Device.horizontalScale(10)
  } as TextStyle,

  TableDetailsPrize: {
    flex: 0.5,
    fontSize: 12,
    fontFamily: fonts.regular,
    color: colors.palette.white,
  } as TextStyle,

  TableDetailsRankHeader: {
    flex: 0.5,
    fontSize: 12,
    fontFamily: fonts.regular,
    color: colors.palette.white,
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
    backgroundColor: colors.modalBackgroundColor,
  } as ViewStyle,

  FlashListContentContainer: {
    paddingBottom: 30,
  } as ViewStyle,
})
