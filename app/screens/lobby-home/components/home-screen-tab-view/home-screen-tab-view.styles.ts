import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'

export const TAB_BAR_MARGIN = 20
export const TAB_BAR_HEIGHT = 40

export const styles = StyleSheet.create({

  TabBar: {
    backgroundColor: colors.palette.white,
    paddingHorizontal: TAB_BAR_MARGIN,
    flexDirection: 'row',
    height: TAB_BAR_HEIGHT,
    alignItems: 'center'
  } as ViewStyle,

  TabBarItem: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 8,
  } as ViewStyle,

  TabBarItemContainer: {
    flex: 1,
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
    marginTop: 4,
    color: colors.palette.blue67,
    fontFamily: fonts.medium,
    fontSize: 14,
  } as TextStyle,

  NotSelectedText: {
    marginTop: 4,
    color: colors.palette.black,
    fontFamily: fonts.medium,
    fontSize: 14
  } as TextStyle,

  TabScreenContainer: {
    flexWrap: 'wrap',
    paddingVertical: 16,
    alignItems: 'center',
    backgroundColor: colors.palette.greyF7,
  } as ViewStyle,

  NewTagLottie: {
    position: 'absolute',
    top: -18,
    right: -12,
    width: 50,
    height: 50,
  } as ViewStyle,
})
