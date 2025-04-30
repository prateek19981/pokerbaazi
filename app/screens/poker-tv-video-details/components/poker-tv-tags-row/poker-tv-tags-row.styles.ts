import { StyleSheet, ViewStyle, TextStyle } from 'react-native'
import { colors, fonts } from '@theme'

export const styles = StyleSheet.create({
  TagsScrollContainer: {
    minHeight: 24,
    width: '100%',
    marginTop: 12
  } as ViewStyle,

  TagsContentContainer: {
    paddingHorizontal: 16
  } as ViewStyle,

  SingleTagContainer: {
    padding: 4,
    paddingHorizontal: 12,
    marginRight: 8,
    borderColor: colors.palette.white008,
    backgroundColor: colors.palette.black0F,
    borderWidth: 1,
    borderRadius: 44
  } as ViewStyle,

  Tag: {
    color: colors.palette.blue100,
    fontSize: 12,
    fontFamily: fonts.regular,
    lineHeight: 14
  } as TextStyle
})
