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
    backgroundColor: colors.palette.black2D,
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottomWidth: 0.5,
    borderColor: colors.palette.black45,
    paddingHorizontal: Device.horizontalScale(20)
  } as ViewStyle,

  HeaderContainer: {
    flexDirection: 'row',
    height: ITEM_HEIGHT,
    backgroundColor: colors.palette.black46,
    alignItems: 'center',
    paddingRight: Device.horizontalScale(16),
    paddingLeft: Device.horizontalScale(20)
  } as ViewStyle,

  TableDetailsRank: {
    flex: 0.7,
    fontSize: 12,
    fontFamily: fonts.regular,
    color: colors.palette.white,
    paddingLeft: Device.horizontalScale(10)
  } as TextStyle,

  TableDetailsPrize: {
    flex: 0.3,
    fontSize: 12,
    fontFamily: fonts.regular,
    color: colors.palette.white,
  } as TextStyle,

  TableDetailsRankHeader: {
    flex: 0.7,
    fontSize: 12,
    fontFamily: fonts.regular,
    color: colors.palette.white,
  } as TextStyle,

  TableDetailsRankClubbed: {
    fontSize: 12,
    fontFamily: fonts.regular,
    color: colors.palette.white,
    textAlign: 'center',
    marginLeft: Device.horizontalScale(4),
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
