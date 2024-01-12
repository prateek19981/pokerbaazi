import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@utils'

export const styles = StyleSheet.create({
  ContainerStyle: {
    flexDirection: "row",
    paddingRight: 16,
  } as ViewStyle,

  FilterItem: {
    borderRadius: 5,
    borderWidth: 1,
    paddingLeft: 10,
    paddingTop: 8,
    paddingBottom: 7,
    paddingRight: 9,
    justifyContent: 'center',
    alignItems: 'center',
    borderColor: colors.palette.gre7A7,
    marginRight: 16,
  } as ViewStyle,

  SelectedFilterItem: {
    backgroundColor: colors.palette.blue67,
    borderColor: colors.palette.blue67,
  } as ViewStyle,

  FilterTitleText: {
    color: colors.palette.gre7A7,
    fontSize: 12 * Device.tableScale,
    lineHeight: 16 * Device.tableScale,
    letterSpacing: 0.048
  } as TextStyle,

  SelectedFilterTitleText: {
    color: colors.palette.white,
  } as TextStyle,

  FilterSubTitleText: {
    color: colors.palette.gre7A7,
    fontSize: 8 * Device.tableScale,
    lineHeight: 16 * Device.tableScale,
    letterSpacing: 0.032,
  } as TextStyle,

  SelectedFilterSubTitleText: {
    color: colors.palette.white,
  } as TextStyle,
})
