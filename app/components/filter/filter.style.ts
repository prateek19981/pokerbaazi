import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  Container: {
    flexDirection: 'row',
    backgroundColor: colors.palette.white,
    borderRadius: 0,
    marginBottom: 20
  } as ViewStyle,

  ButtonContainer: {
    flex: 1,
    marginTop: 10,
    alignItems: "center",
    justifyContent: "center",
  } as ViewStyle,

  TextStyle: {
    fontSize: 12,
    lineHeight: 17,
    marginVertical: 5,
    fontFamily: fonts.medium
  } as TextStyle,

  IndicatorStyle: {
    height: 3,
    width: 52,
    marginTop: 3,
    backgroundColor: colors.palette.blue67,
  } as ViewStyle,

  HeaderRight: {
    flexDirection: 'row',
  } as ViewStyle,

  HeaderRightIcon: {
    marginLeft: 8,
  } as ViewStyle,

  HeaderView: {
    backgroundColor: colors.palette.blue67,
    borderBottomWidth: 0,
    paddingHorizontal: 20,
  } as ViewStyle,

  TitleText: {
    fontSize: 18,
    fontFamily: fonts.regular,
    color: colors.palette.white,
  } as TextStyle,

  IconBack: {
    height: 40,
    width: 40
  },

  UpperInnerContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 18,
  } as ViewStyle,

  RowCenter: {
    flexDirection: 'row',
    alignItems: 'center'
  } as ViewStyle,

  HeaderText: {
    fontSize: 16,
    lineHeight: 23,
    fontFamily: fonts.regular,
    color: colors.palette.black933,
    marginRight: 8,
  } as TextStyle,

  BaaziCareText: {
    color: colors.palette.blue67,
    marginLeft: 9
  } as TextStyle,

  FilterContainer: {
    flexDirection: 'row',
    marginLeft: 16,
    marginTop: 10
  } as ViewStyle,

  FilterButton: {
    paddingVertical: 7,
    paddingHorizontal: 8,
    borderWidth: 1,
    borderRadius: 6,
    borderColor: colors.palette.greyCAC,
    flexDirection: 'row',
    alignItems: 'center'
  } as ViewStyle,

  SelectedFilter: {
    borderColor: isDark ? colors.palette.whiteEA : colors.palette.blue04
  } as ViewStyle,

  SelectedFilterText: {
    color: isDark ? colors.palette.whiteEA : colors.palette.blue04
  } as TextStyle,

  RemoveFilter: {
    marginLeft: 8
  } as ViewStyle,

  FilterBetweenSpace: {
    marginLeft: 10,
  } as ViewStyle,

  FilterText: {
    fontSize: 12,
    lineHeight: 17,
    fontFamily: fonts.regular,
    color: colors.palette.white86,
  } as TextStyle,
})
