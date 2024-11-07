import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@utils'

export const styles = StyleSheet.create({
  ContentContainer: {
    padding: 16,
    margin: 16,
    borderRadius: 16,
    backgroundColor: colors.palette.blue836,
    gap: 16,
    height: 400
  } as ViewStyle,

  OtherSettingsText: {
    fontSize: 14,
    color: colors.palette.grey909,
    fontFamily: fonts.regular,
    marginBottom: 8
  } as TextStyle,

  ItemContainer: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between'
  } as ViewStyle,

  ItemTextContainer: {
    flex: 1
  } as ViewStyle,

  ItemText: {
    color: colors.palette.white,
    fontFamily: fonts.regular,
    fontSize: 14,
    marginTop: 4
  } as TextStyle,

  SwitchStyle: {
    transform: [{ scaleX: 0.9 }, { scaleY: 0.9 }]
  } as ViewStyle,

  DisabledSwitchStyle: {
    opacity: 0.4
  } as ViewStyle,

  ItemDesc: {
    color: colors.palette.grey,
    fontFamily: fonts.regular,
    marginTop: 4,
    fontSize: 10
  } as TextStyle

})
