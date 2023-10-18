import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'

export const styles = StyleSheet.create({
  ContentContainer: {
    paddingHorizontal: 16,
  } as ViewStyle,

  OtherSettingsText: {
    fontSize: 14,
    color: colors.palette.grey909,
    fontFamily: fonts.regular,
    marginBottom: 8,
  } as TextStyle,

  ItemContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginVertical: 11
  } as ViewStyle,

  ItemText: {
    color: colors.palette.white,
    fontFamily: fonts.regular,
    fontSize: 14,
  } as TextStyle,

  SwitchStyle: {
    transform: [{ scaleX: 0.9 }, { scaleY: 0.9 }],
  } as ViewStyle,

  ItemDesc: {
    color: colors.palette.grey,
    fontFamily: fonts.regular,
    marginVertical: -8,
    fontSize: 10,
  } as TextStyle,

})
