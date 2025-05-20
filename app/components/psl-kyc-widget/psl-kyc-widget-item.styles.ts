import { colors, fonts } from '@theme'
import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'

export const styles = StyleSheet.create({
  ItemContainer: {
    backgroundColor: colors.palette.white
  } as ViewStyle,

  ImageContainer: {
    padding: 16
  } as ImageStyle,

  ItemSubView: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16
  } as ViewStyle,

  Icon: {
    width: 64,
    height: 52,
    marginLeft: 8
  } as ImageStyle,

  HeadingContainer: {
    flex: 1
  } as ViewStyle,

  Heading: {
    fontFamily: fonts.bold,
    fontSize: 16,
    color: colors.palette.black00,
    marginBottom: 4
  } as TextStyle,

  Label: {
    fontFamily: fonts.regular,
    fontSize: 12,
    lineHeight: 16,
    color: colors.palette.grey5B5
  } as TextStyle,

  ButtonRow: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    columnGap: 16
  } as ViewStyle,

  ButtonStyle: {
    flex: 1,
    backgroundColor: colors.palette.blue04,
    borderRadius: 8,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row'
  } as ViewStyle,

  ButtonText: {
    fontFamily: fonts.medium,
    color: colors.palette.white,
    fontSize: 14,
    lineHeight: 16
  } as TextStyle,

  SecondaryButton: {
    borderWidth: 1,
    borderColor: colors.palette.blue04,
    backgroundColor: colors.palette.white
  } as ViewStyle,

  SecondaryButtonText: {
    color: colors.palette.blue04
  } as TextStyle
})
