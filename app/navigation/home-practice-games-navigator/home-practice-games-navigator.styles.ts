import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@utils'

const TAB_WIDTH = Device.screenWidth / 2
const TAB_INDICATOR_WIDTH = 94
const TAB_INDICATOR_MARGIN = (TAB_WIDTH - TAB_INDICATOR_WIDTH) / 2

export const styles = StyleSheet.create({
  InitialLayout: {
    width: Device.screenWidth,
    height: 100,
  } as ViewStyle,

  LabelStyle: {
    fontSize: 12,
    justifyContent: 'center',
    alignItems: 'center',
  } as TextStyle,

  TabBarStyle: {
    shadowColor: colors.palette.shadowColor,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 4.5,
  } as ViewStyle,

  IndicatorStyle: {
    height: 3,
    width: 110,
    backgroundColor: colors.palette.blue04,
    marginHorizontal: (Device.screenWidth / 4 - 15) / 2,
  },

  NavigatorIconStyle: {
    height: 20,
    justifyContent: 'center',
    alignItems: 'center',
  } as ViewStyle,
})
