import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@utils'

export const TAB_BAR_MARGIN = 20
export const TAB_BAR_HEIGHT = 40
export const tabBarWidth = Device.screenWidth - TAB_BAR_MARGIN * 2
export const PAGE_WIDTH = Device.screenWidth

export const styles = StyleSheet.create({

  TabBar: {
    backgroundColor: colors.palette.white,
    paddingHorizontal: TAB_BAR_MARGIN,
    flexDirection: 'row',
    height: TAB_BAR_HEIGHT,
    alignItems: 'center'
  } as ViewStyle,

  TabBarItem: {
    width: tabBarWidth / 3,
    alignItems: 'center',
    paddingVertical: 8,
  } as ViewStyle,

  TabBarItemContainer: {
    width: tabBarWidth / 3,
  } as ViewStyle,

  TabBarIndicator: {
    backgroundColor: colors.palette.blue67,
    height: 4,
    borderTopStartRadius: 5,
    borderTopEndRadius: 5,
  } as ViewStyle,

  CarouselStyle: {
    backgroundColor: colors.palette.greyF7
  } as ViewStyle,

  SelectedText: {
    color: colors.palette.blue67,
    fontFamily: fonts.medium,
    fontSize: 14,
  } as TextStyle,

  NotSelectedText: {
    color: colors.palette.black,
    fontFamily: fonts.medium,
    fontSize: 14,

  } as TextStyle,

  TabScreenContainer: {
    flexWrap: 'wrap',
    paddingVertical: 16,
    alignItems: 'center',
    backgroundColor: colors.palette.greyF7,
  } as ViewStyle,
})
