import { ImageStyle, StyleSheet } from 'react-native'
import { Device } from '@utils'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({

  InitialLayout: {
    width: Device.screenWidth,
    height: 100,
  },

  TabBarStyle: {
    backgroundColor: colors.tabBarBackgroundColor,
  },

  IndicatorStyle: {
    backgroundColor: colors.tabBarActiveIndicatorColor,
  },

  LabelStyle: {
    fontSize: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },

  NavigatorIconStyle: {
    height: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },

  LargeIcon: {
    resizeMode: 'contain',
    width: 24,
    height: 24,
  } as ImageStyle,

  LargeIconTables: {
    width: 30,
  } as ImageStyle,

})
