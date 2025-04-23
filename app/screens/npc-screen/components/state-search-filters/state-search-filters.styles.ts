import { Device } from '@baazi-games/rn-utils-device'
import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'

export const styles = StyleSheet.create({
  Container: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    height: 56,
    maxHeight: 56,
    marginLeft: 16,
    marginRight: 8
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

  ScrollContainer: {
    width: Device.screenWidth - 88
  } as ViewStyle,

  ContentContainer: {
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
  } as ViewStyle,

  SearchIconContainer: {
    width: 88,
    height: 32,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 0.5,
    borderRadius: 8,
    borderColor: colors.palette.greyD3D,
    backgroundColor: colors.palette.black00,
    marginLeft: 12
  } as ViewStyle,

  SearchPlaceholder: {
    marginLeft: 4,
    fontSize: 12,
    lineHeight: 16,
    color: colors.palette.greyD3D
  } as TextStyle,
})
