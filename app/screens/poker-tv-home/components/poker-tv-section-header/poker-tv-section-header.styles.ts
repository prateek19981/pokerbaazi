import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'

export const styles = StyleSheet.create({
  HeaderStyle: {
    paddingHorizontal: 16,
    justifyContent: 'space-between',
    alignItems: 'center',
    width: '100%',
    flexDirection: 'row',
    marginBottom: 8,
  } as ViewStyle,

  MainSeriesHeaderTitle: {
    flex: 1,
    fontSize: 18,
    color: colors.palette.greyF9E,
    fontFamily: fonts.medium
  },
  SubSeriesHeader: {
    flex: 1,
    fontSize: 16,
    color: colors.palette.greyE9E,
    fontFamily: fonts.regular
  },
  ButtonTitle: {
    color: colors.palette.white,
    fontSize: 14,
  } as TextStyle,

  ButtonTitleContainer: {
    paddingLeft: 16,
  } as ViewStyle,
})
