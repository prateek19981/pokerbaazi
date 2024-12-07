import { colors, fonts } from '@theme'
import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'

export const styles = StyleSheet.create({
  AwardDetailsCard: {
    zIndex: 1,
    marginTop: -28,
    marginBottom: 16,
    paddingTop: 14,
    paddingBottom: 2,
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderBottomLeftRadius: 12,
    borderBottomRightRadius: 12,
    backgroundColor: colors.palette.blueF4
  } as ViewStyle,

  TrophyIcon: {
    height: 28,
    width: 28
  } as ImageStyle,

  Text: {
    fontSize: 10,
    lineHeight: 16,
    fontFamily: fonts.medium,
    marginLeft: 4,
    color: colors.palette.grey646
  } as TextStyle
})
