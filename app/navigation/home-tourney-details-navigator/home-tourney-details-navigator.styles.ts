import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@utils'

const width = Device.screenWidth

export const styles = StyleSheet.create({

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
  },

  IndicatorStyle: {
    height: 3,
    width: 52,
    backgroundColor: colors.palette.blue04,
    marginHorizontal: (width / 4 - 52) / 2,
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
    width: 24,
    height: 24,
  } as ImageStyle,

})
