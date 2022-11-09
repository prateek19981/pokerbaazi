import { ImageStyle, StyleSheet } from 'react-native'
import { Device } from '@utils'

const width = Device.screenWidth

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({

  InitialLayout: {
    width,
    height: 100,
  },

  TabBarStyle: {
    shadowColor: colors.palette.shadowColor,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 4.5,
    backgroundColor: colors.tabBarBackgroundColor,
  },

  IndicatorStyle: {
    height: 3,
    width: 52,
    backgroundColor: colors.tabBarActiveIndicatorColor,
    marginHorizontal: (width / 4 - 52) / 2,
    zIndex: 9999,
  },

  LabelStyle: {
    fontSize: 10,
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
    width: 24,
    height: 24,
  } as ImageStyle,

  LargeIconTables: {
    width: 30,
  } as ImageStyle,

})
