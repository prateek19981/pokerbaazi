import { ImageStyle, StyleSheet } from 'react-native'
import { Device } from '@utils'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({

  InitialLayout: {
    width: Device.screenWidth,
    height: 62,
  },

  TabBarStyle: {
    backgroundColor: colors.tabBarBackgroundColor,
    height: 62,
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
    width: 22,
  } as ImageStyle,

})
