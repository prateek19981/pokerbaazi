import { colors, fonts } from '@theme'
import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
export const styles = StyleSheet.create({
  DisclaimerView: {
    flexDirection: 'row',
    gap: 6,
    backgroundColor: colors.palette.blueF4,
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 6,
    marginTop: 10
  } as ViewStyle,

  DisclaimerText: {
    flex: 1,
    fontFamily: fonts.medium,
    fontSize: 10,
    lineHeight: 12,
    color: colors.palette.grey9D
  } as TextStyle
})
