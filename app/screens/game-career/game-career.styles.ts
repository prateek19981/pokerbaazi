import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'
import { Device } from '@utils'

export const CAREER_TABS_HEIGHT = 46
export const TAB_WIDTH = 120

export const makeStyles = (colors: any, _isDark: boolean) => StyleSheet.create({
  Container: {
    backgroundColor: colors.screenBackgroundColorHigh,
    flex: 1
  } as ViewStyle,

  HeaderContainerStyle: {
    backgroundColor: colors.palette.blue04
  } as ViewStyle,

  SearchIcon: {
    height: 20,
    width: 20,
    marginRight: 8
  } as ImageStyle,

  ScrollContainer: {
    flex: 1
  } as ViewStyle,

  ParentScrollContainer: {
    paddingBottom: (Device.insetBottom || 10) + 20
  } as ViewStyle,

  TabsComponent: {
    backgroundColor: colors.screenBackgroundColorHigh
  } as ViewStyle,

  TabsContainer: {
    width: Device.screenWidth,
    height: CAREER_TABS_HEIGHT,
    backgroundColor: colors.palette.white,
    borderBottomWidth: 1,
    borderBottomColor: colors.palette.greyEDE
  } as ViewStyle,

  TabsContentContainer: {
    // flex: 1,
    // paddingHorizontal: 16
  } as ViewStyle,

  Tab: {
    justifyContent: 'center',
    alignItems: 'center',
    // width: TAB_WIDTH,
    height: '100%',
    marginHorizontal: 16
  } as ViewStyle,

  TabTitle: {
    fontSize: 12,
    fontFamily: fonts.medium,
    textAlign: 'center',
    color: colors.palette.gre7A7
  } as TextStyle,

  TabTitleActive: {
    fontFamily: fonts.semibold,
    color: colors.palette.blue04
  } as TextStyle,

  ActiveTabIndicator: {
    height: 3,
    backgroundColor: colors.palette.blue04,
    width: '100%',
    bottom: 0,
    position: 'absolute'
  } as ViewStyle

})
