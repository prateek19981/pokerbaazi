import { colors, fonts } from '@theme'
import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'

export const styles = StyleSheet.create({
  Container: {
    marginTop: 24,
    marginBottom: 8,
    marginHorizontal: 16
  } as ViewStyle,

  Title: {
    fontFamily: fonts.semibold,
    fontSize: 16,
    lineHeight: 24,
    color: colors.palette.black212,
    marginBottom: 12
  } as TextStyle,

  BlockItem: {
    borderWidth: 1,
    borderColor: colors.palette.black05,
    borderRadius: 16,
    backgroundColor: colors.palette.white,
    padding: 12,
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 4
  } as ViewStyle,

  BlockItemImageView: {
    height: 32,
    width: 32,
    backgroundColor: colors.palette.blueEFF6,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12
  } as ImageStyle,

  BlockItemText: {
    fontFamily: fonts.medium,
    fontSize: 14,
    lineHeight: 20,
    color: colors.palette.black80,
    flex: 1,
    paddingRight: 8
  } as TextStyle
})
