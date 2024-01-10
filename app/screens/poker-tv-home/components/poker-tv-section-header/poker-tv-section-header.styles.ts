import { StyleSheet } from 'react-native'
import { colors, fonts } from '@theme'
import { SECTION_VERTICAL_MARGIN } from '@constants'

export const styles = StyleSheet.create({
  HeaderStyle: {
    paddingHorizontal: 16,
    justifyContent: 'space-between',
    alignItems: 'center',
    flexDirection: 'row',
    marginVertical: SECTION_VERTICAL_MARGIN,
  },
  SubTitle: {
    color: colors.palette.white,
    fontSize: 14,
  },
  MainTitle: {
    color: colors.palette.white,
    fontSize: 14,
    fontFamily: fonts.medium,
  },
  ButtonTitle: {
    color: colors.palette.white,
    fontSize: 14,
  },
})
