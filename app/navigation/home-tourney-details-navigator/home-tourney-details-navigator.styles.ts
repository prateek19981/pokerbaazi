import { ImageStyle, StyleSheet } from 'react-native'
import { Device } from '@utils'
import { fonts } from '@theme'

const SCREEN_WIDTH = Device.screenWidth

const MIN_TAB_WIDTH = 82

export const makeStyles = (colors: any, _isDark: boolean, tabLength = 4) => StyleSheet.create({

  InitialLayout: {
    width: Device.screenWidth,
    height: 62,
  },

  TabBarStyle: {
    height: 62,
    backgroundColor: colors.tabBarBackgroundColor,
  },

  IndicatorStyle: {
    backgroundColor: colors.tabBarActiveIndicatorColor,
  },

  TabBarItemStyle: {
    width: Math.max(SCREEN_WIDTH / tabLength, MIN_TAB_WIDTH)
  },

  LabelStyle: {
    fontSize: 12,
    fontFamily: fonts.medium,
    justifyContent: 'center',
    alignItems: 'center',
    textTransform: 'capitalize',
    width: Math.max(SCREEN_WIDTH / tabLength, MIN_TAB_WIDTH)
  },

  NavigatorIconStyle: {
    height: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },

  LargeIcon: {
    resizeMode: 'contain',
    width: 20,
    height: 20,
  } as ImageStyle,

  LargeIconTables: {
    width: 28,
  } as ImageStyle,

})
