import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'

export const styles = StyleSheet.create({
  Container: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    borderBottomWidth: 2,
    borderBottomColor: colors.palette.greyF2,
    height: 56
  } as ViewStyle,

  FilterButton: {
    paddingVertical: 7,
    paddingHorizontal: 8,
    borderWidth: 1,
    borderRadius: 6,
    backgroundColor: colors.filtersButtonBackgroundColor,
    borderColor: colors.filterInactiveBorderColor,
    flexDirection: 'row',
    alignItems: 'center'
  } as ViewStyle,

  FilterButtonSelected: {
    borderColor: colors.filterActiveBorderColor,
    backgroundColor: colors.filtersButtonActiveBackgroundColor
  } as ViewStyle,

  ContentContainer: {
    marginHorizontal: 16,
    alignItems: 'center',
    justifyContent: 'center'
  } as ViewStyle,

  FilterContainer: {
    width: 70,
    height: 36,
    borderWidth: 1,
    borderRadius: 8,
    marginRight: 16,
    alignItems: 'center',
    paddingHorizontal: 8,
    justifyContent: 'space-between',
    flexDirection: 'row',
    borderColor: colors.palette.blue04,
    backgroundColor: colors.palette.blueF4
  } as ViewStyle,

  FilterContainerExtended: {
    borderColor: colors.palette.grayBE,
    backgroundColor: colors.palette.greyF2
  } as ViewStyle,

  FilterText: {
    fontFamily: fonts.medium,
    fontSize: 12,
    color: colors.palette.blue04,
    textTransform: 'uppercase'
  } as TextStyle,

  FilterTextExtended: {
    color: colors.palette.black212
  } as TextStyle,

  ArrowStyle: {
    transform: [{ rotate: '-90deg' }]
  } as ViewStyle
})
