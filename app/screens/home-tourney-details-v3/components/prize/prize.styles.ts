import { TOURNEY_DETAILS_SCREENS_PADDING } from '@constants'
import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'

export const ITEM_HEIGHT = 62

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  Container: {
    flex: 1,
    backgroundColor: colors.screenBackgroundColorHigh,
    paddingTop: TOURNEY_DETAILS_SCREENS_PADDING
  } as ViewStyle,

  FlatListContentContainer: {
    paddingTop: 10,
    paddingBottom: 100
  } as ViewStyle,

  ListHeaderContainerStyle: {
    marginTop: 8
  } as ViewStyle,

  ItemContainer: {
    flexDirection: 'row',
    backgroundColor: colors.cardViewBackgroundColor,
    borderRadius: 12,
    paddingHorizontal: 16,
    marginHorizontal: 16,
    marginVertical: 6,
    height: ITEM_HEIGHT,
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 1,
    borderColor: isDark ? colors.palette.black0E : colors.palette.greyE9E,
    paddingRight: 16
  } as ViewStyle,

  CardContainer: {
  } as ViewStyle,

  FistItemRowContent: {
    width: 82,
    alignItems: 'center',
    justifyContent: 'center'
  } as ViewStyle,

  ThirdItemRowContent: {
    width: 86,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-start'
  } as ViewStyle,

  EmptyList: {
    height: 300,
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: 32
  } as ViewStyle,

  EmptyListText: {
    fontSize: 14,
    color: isDark ? colors.palette.whiteEA : colors.palette.black27,
    fontFamily: fonts.regular,
    textAlign: 'center'
  } as TextStyle,

  TextPrimary: {
    fontSize: 14,
    color: isDark ? colors.palette.whiteEA : colors.palette.black00,
    fontFamily: fonts.regular
  } as TextStyle,

  TextPrimaryBlack: {
    fontSize: 14,
    color: isDark ? colors.palette.whiteEA : colors.palette.black00,
    fontFamily: fonts.medium
  } as TextStyle,

  TextPrimaryPercent: {
    marginLeft: 2,
    marginTop: 2,
    fontSize: 10,
    color: isDark ? colors.palette.whiteA0 : colors.palette.grey47,
    fontFamily: fonts.regular
  } as TextStyle,

  MoneyIconStyle: {
    width: 16,
    height: 16,
    marginRight: 6
  } as ImageStyle,

  SatelliteToImage: {
    width: 30,
    height: 30,
    marginRight: 3
  } as ImageStyle,

  PodiumRankImage: {
    width: 26,
    height: 26
  } as ImageStyle,

  HeaderContainer: {
    marginTop: 8,
    borderBottomWidth: 0.5,
    borderTopWidth: 0.5,
    borderColor: colors.palette.black10,
    paddingVertical: 12,
    paddingLeft: 36,
    paddingRight: 16,
    marginBottom: 10,
    backgroundColor: colors.screenBackgroundColorHigh,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between'
  } as ViewStyle,

  HeaderFirstItemOfRow: {
    width: 82,
    alignItems: 'center',
    justifyContent: 'center'
  } as ViewStyle,

  HeaderSecondItemOfRow: {
    width: 86,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-start'
  } as ViewStyle,

  TextCaption: {
    fontSize: 11,
    color: colors.palette.grey9D,
    fontFamily: fonts.regular
  } as TextStyle
})
