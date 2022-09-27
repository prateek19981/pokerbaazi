import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  Container: {
    flex: 1,
    backgroundColor: isDark ? colors.palette.black : colors.screenBackgroundColorHigh,
  } as ViewStyle,
  Header: {
    flex: 1,
    flexDirection: 'row',
    paddingBottom: 14,
  } as ViewStyle,
  LeftContainer: {
    flex: 1,
    flexGrow: 3,
    flexDirection: 'row',
    alignItems: 'center',
  } as ViewStyle,
  RightContainer: {
    flexGrow: 2,
    flex: 1,
    alignItems: 'center',
    justifyContent: 'flex-start',
    flexDirection: 'row',
  } as ViewStyle,

  Heading: {
    fontSize: 12,
    fontFamily: fonts.medium,
    marginLeft: 4,
    color: isDark ? colors.palette.white : colors.palette.black
  } as TextStyle,

  InnerContainer: {
    flex: 1,
    margin: 16
  } as ViewStyle,

  HeaderContainer: {
    backgroundColor: colors.headerColor,
    borderBottomWidth: 1,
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
    alignItems: 'center'
  },
  FilterIcon: {
    width: 13.5,
    height: 13.5,
    marginRight: 5,
  },
  FilterText: {
    fontSize: 12,
    lineHeight: 16,
    color: isDark ? colors.palette.grey9E : colors.palette.greyA6A,
  },
  DetailsContainer: {
    flex: 1
  } as ViewStyle,
  ImageIcon: {
    width: 16,
    height: 16,
  } as ImageStyle
})
