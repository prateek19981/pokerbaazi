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
    marginVertical: SECTION_VERTICAL_MARGIN,
  } as ViewStyle,

  SubTitle: {
    flex: 1,
    color: colors.palette.white,
    fontSize: 14,
  } as TextStyle,

  MainTitle: {
    flex: 1,
    color: colors.palette.white,
    fontSize: 14,
    fontFamily: fonts.medium,
  } as TextStyle,

  ButtonTitle: {
    color: colors.palette.white,
    fontSize: 14,
  } as TextStyle,

  ButtonTitleContainer: {
    paddingLeft: 16,
  } as ViewStyle,
})
