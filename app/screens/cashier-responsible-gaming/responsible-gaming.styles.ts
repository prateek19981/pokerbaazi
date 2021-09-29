import { StyleSheet, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@utils'

const TAB_WIDTH = Device.screenWidth / 4

export const styles = StyleSheet.create({
  IndicatorStyle: {
    backgroundColor: colors.palette.blue04,
    width: TAB_WIDTH,
  },

  TabBarContentContainerStyle: {
    width: TAB_WIDTH,
  } as ViewStyle,

  LabelStyle: {
    fontSize: 10,
    fontFamily: fonts.regular,
    justifyContent: 'center',
    alignItems: 'center',
    width: TAB_WIDTH,
  },

  Flex: {
    flex: 1
  }
})
