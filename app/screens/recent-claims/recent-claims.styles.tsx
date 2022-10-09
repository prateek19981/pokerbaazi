import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'

import { fonts } from '@theme'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({

  Container: {
    flex: 1,
    backgroundColor: isDark ? colors.palette.black : colors.palette.white,
  } as ViewStyle,

  FilterIconContainer: {
    flexDirection: 'row',
    width: 66,
    height: 32,
    borderWidth: 1,
    borderColor: isDark ? colors.palette.grey9E : colors.palette.greyA6A,
    borderRadius: 4,
    marginBottom: 25,
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: 16
  } as ViewStyle,

  FilterIcon: {
    width: 14,
    height: 14,
    marginRight: 5,
  } as ImageStyle,

  FilterText: {
    fontSize: 12,
    color: isDark ? colors.palette.grey9E : colors.palette.greyA6A,
  } as TextStyle,

  ListHeaderContainer: {
    flexDirection: 'row',
    paddingBottom: 14,
    marginHorizontal: 16,
    backgroundColor: isDark ? colors.palette.black : colors.palette.white
  } as ViewStyle,

  LeftContainer: {
    width: 215,
    flexDirection: 'row',
    alignItems: 'center',
  } as ViewStyle,

  RightContainer: {
    alignItems: 'center',
    justifyContent: 'flex-start',
    flexDirection: 'row',
  } as ViewStyle,

  ListHeader: {
    fontSize: 12,
    fontFamily: fonts.medium,
    marginLeft: 4,
    color: isDark ? colors.palette.white : colors.palette.black
  } as TextStyle,

  InnerContainer: {
    flex: 1,
    marginVertical: 16,
    backgroundColor: isDark ? colors.palette.black : colors.white,
  } as ViewStyle,

  ImageIcon: {
    width: 16,
    height: 16,
  } as ImageStyle,

  ListFooter: {
    height: 100
  } as ViewStyle,

})
