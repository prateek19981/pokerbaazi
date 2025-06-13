import { colors, fonts } from '@theme'
import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'

const BUTTON_HEIGHT = 40
export const styles = StyleSheet.create({
  ItemContainer: {
    backgroundColor: colors.palette.white
  } as ViewStyle,

  ItemSubContainer: {
    padding: 16,
    paddingTop: 0
  } as ViewStyle,

  HeaderView: {
    padding: 16,
    paddingBottom: 0,
    minHeight: 94
  } as ImageStyle,

  HeaderSpacedRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16
  } as ViewStyle,

  HeaderText: {
    fontFamily: fonts.semibold,
    fontSize: 12,
    lineHeight: 16,
    color: colors.palette.black00
  } as TextStyle,

  ButtonRow: {
    flexDirection: 'row',
    alignItems: 'center',
    columnGap: 16,
  } as ViewStyle,

  Button: {
    height: BUTTON_HEIGHT,
    flex: 1,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle,

  ButtonText: {
    fontFamily: fonts.medium,
    fontSize: 14,
    lineHeight: 16
  } as TextStyle,

  PrimaryButton: {
    backgroundColor: colors.palette.blue04
  } as ViewStyle,

  PrimaryButtonText: {
    color: colors.palette.white
  } as TextStyle,

  SecondaryButton: {
    borderWidth: 1,
    borderColor: colors.palette.blue04
  } as ViewStyle,

  SecondaryButtonText: {
    color: colors.palette.blue04
  } as TextStyle
})
