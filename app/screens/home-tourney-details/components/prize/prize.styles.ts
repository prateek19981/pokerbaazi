import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'
import { Device } from '@utils'

export const ITEM_WIDTH = Device.screenWidth - 40
export const ITEM_HEIGHT = 62

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  Container: {
    flex: 1,
    backgroundColor: colors.screenBackgroundColorHigh,
  } as ViewStyle,

  FlatListContentContainer: {
    paddingBottom: 100,
  } as ViewStyle,

  ListHeaderContainerStyle: {
    marginTop: 8,
  } as ViewStyle,

  ItemContainer: {
    paddingLeft: 20,
    paddingRight: 20,
  } as ViewStyle,

  CardContainer: {
    flexDirection: 'row',
    backgroundColor: colors.cardViewBackgroundColor,
    borderRadius: 12,
    paddingHorizontal: 10,
    marginVertical: 6,
    height: ITEM_HEIGHT,
    alignItems: 'center',
    justifyContent: 'space-between',
  } as ViewStyle,

  FistItemRowContent: {
    width: '50%',
    marginLeft: 16,
  } as ViewStyle,

  ThirdItemRowContent: {
    width: '40%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-start',
    marginRight: Device.horizontalScale(-16),
  } as ViewStyle,

  EmptyList: {
    height: 300,
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: 32,
  } as ViewStyle,

  EmptyListText: {
    fontSize: 14,
    color: isDark ? colors.palette.whiteEA : colors.palette.black27,
    fontFamily: fonts.regular,
    textAlign: 'center'
  } as TextStyle,

  TextPrimary: {
    fontSize: 13,
    color: isDark ? colors.palette.whiteEA : colors.palette.black27,
    fontFamily: fonts.regular,
  } as TextStyle,

  TextPrimaryBlack: {
    fontSize: 14,
    color: isDark ? colors.palette.whiteEA : colors.palette.black27,
    fontFamily: fonts.regular,
    textAlign: 'center'
  } as TextStyle,

  TextPrimaryPercent: {
    marginLeft: 2,
    marginTop: 2,
    fontSize: 10,
    color: isDark ? colors.palette.whiteA0 : colors.palette.grey47,
    fontFamily: fonts.regular,
  } as TextStyle,

  MoneyIconStyle: {
    width: 16,
    height: 16,
    marginRight: 6,
  } as ImageStyle,

  TicketIconStyle: {
    width: 16,
    height: 16,
    marginRight: 6,
    transform: [{ rotate: '100deg' }]
  } as ImageStyle,
})
