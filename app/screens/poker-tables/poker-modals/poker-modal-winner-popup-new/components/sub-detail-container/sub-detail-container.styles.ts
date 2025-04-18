import { colors, fonts } from '@theme'
import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { Z_INDEX_MODALS } from '../../../../../poker-tables/poker-table-view/poker-table-view.config'

export const styles = StyleSheet.create({
  OuterContainer: {
    width: '100%',
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: Z_INDEX_MODALS.WINNER_CONGRATS_POPUP,
    paddingTop: 16,
    paddingHorizontal: 16
  } as ViewStyle,

  TotalSplashAmountContainer: {
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row'
  } as ViewStyle,

  GoldStar: {
    width: 16,
    height: 16
  } as ImageStyle,

  MegaSplashAmount: {
    marginHorizontal: 12,
    fontSize: 28,
    fontFamily: fonts.bold
  } as TextStyle,

  OtherDataContainer: {
    marginTop: 12,
    width: '100%',
    alignItems: 'center',
    justifyContent: 'space-around',
    flexDirection: 'row'
  } as ViewStyle,

  OtherDataSubContainer: {
    width: '30%',
    borderRadius: 8,
    paddingVertical: 4,
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle,

  OtherDataSubContainerLeft: {
    alignSelf: 'flex-start',
    alignItems: 'flex-start',
    justifyContent: 'center'
  } as ViewStyle,

  OtherDataSubContainerRight: {
    alignSelf: 'flex-end',
    alignItems: 'flex-end',
    justifyContent: 'center'
  } as ViewStyle,

  OtherAmount: {
    fontSize: 13,
    fontFamily: fonts.semibold,
    color: colors.palette.white,
    textAlign: 'center'
  } as TextStyle,

  OtherLabel: {
    marginTop: 4,
    fontSize: 11,
    fontFamily: fonts.medium,
    color: colors.palette.greyBA1,
    textAlign: 'center'
  } as TextStyle
})
