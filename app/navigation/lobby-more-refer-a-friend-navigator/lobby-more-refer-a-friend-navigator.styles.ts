import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'
import { Device } from '@utils'

const width = Device.screenWidth
const TAB_WIDTH = width / 4
const TAB_INDICATOR_WIDTH = 80
const TAB_INDICATOR_MARGIN = (TAB_WIDTH - TAB_INDICATOR_WIDTH) / 2

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  LabelStyle: {
    fontSize: 12,
    lineHeight: 17,
    justifyContent: 'center',
    alignItems: 'center',
    fontFamily: fonts.regular,
    textTransform: 'capitalize',
    width: width / 4,
    textAlign: 'center',
    color: colors.tabBarInactiveTextColor
  } as TextStyle,

  TabBarStyle: {
    elevation: 4.5,
    height: 43,
    backgroundColor: colors.tabBarBackgroundColor,
    borderRadius: 0,
    shadowColor: colors.palette.shadowColor,
    shadowOffset: {
      width: 0,
      height: 0,
    },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    marginBottom: 10
  } as ViewStyle,

  IndicatorStyle: {
    height: 2,
    width: TAB_INDICATOR_WIDTH,
    marginTop: 3,
    backgroundColor: colors.tabBarActiveIndicatorColor,
    marginHorizontal: TAB_INDICATOR_MARGIN,
  } as ViewStyle,

  TabBarContentContainerStyle: {
    paddingVertical: 10,

  } as ViewStyle,

  ActiveLabelStyle: {
    color: colors.tabBarActiveTextColor
  } as TextStyle,

  ActiveTabContainerStyle: {
    borderBottomWidth: 2,
    borderColor: colors.tabBarActiveIndicatorColor,
  } as ViewStyle,

  TabContainerStyle: {
    backgroundColor: colors.tabBarBackgroundColor,
  } as ViewStyle,

})
