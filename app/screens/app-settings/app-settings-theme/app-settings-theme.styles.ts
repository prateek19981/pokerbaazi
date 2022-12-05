import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'
import { Device } from '@baazi-games/rn-utils-device'

const CARD_MARGIN_HORIZONTAL = 16
const CARD_PADDING_HORIZONTAL = 10

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  Container: {
    flex: 1,
    backgroundColor: colors.screenBackgroundColorHigh,
  } as ViewStyle,

  HeaderContainer: {
    backgroundColor: colors.headerColor,
  } as ViewStyle,

  ThemeSection: {
    marginTop: 20,
  } as ViewStyle,

  CardViewNew: {
    paddingHorizontal: CARD_PADDING_HORIZONTAL,
    paddingVertical: 10,
    justifyContent: 'center',
    backgroundColor: colors.cardViewBackgroundColor,
    marginHorizontal: CARD_MARGIN_HORIZONTAL,
    flexDirection: 'row',
    borderRadius: 20,
  } as ViewStyle,

  FlatListContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    alignContent: 'center'
  } as ViewStyle,
})
