import { ImageStyle, StyleSheet } from 'react-native'
import { Device } from '@utils'
import { TAB_BAR_TOURNEY_DETAILS_HEIGHT } from '../navigator-styles'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({

  InitialLayout: {
    width: Device.screenWidth,
    height: TAB_BAR_TOURNEY_DETAILS_HEIGHT,
  },

  TabBarStyle: {
    backgroundColor: colors.tabBarBackgroundColor,
    height: TAB_BAR_TOURNEY_DETAILS_HEIGHT,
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
