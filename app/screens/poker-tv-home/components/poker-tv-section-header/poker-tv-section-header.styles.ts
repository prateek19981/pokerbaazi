import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { SECTION_VERTICAL_MARGIN } from '@constants'

export const styles = StyleSheet.create({
  HeaderStyle: {
    paddingHorizontal: 16,
    justifyContent: 'space-between',
    alignItems: 'center',
    width: '100%',
    flexDirection: 'row',
    marginBottom: SECTION_VERTICAL_MARGIN,
  } as ViewStyle,

  MainSeriesHeaderTitle: {
    flex: 1,
    fontSize: 16,
    color: colors.palette.greyF9E,
    fontFamily: fonts.medium
  },
  SubSeriesHeader: {
    flex: 1,
    fontSize: 14,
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
