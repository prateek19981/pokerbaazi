import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@utils'

const TAB_WIDTH = 120

export const styles = StyleSheet.create({

  IndicatorStyle: {
    backgroundColor: colors.palette.blue04,
    // width: TAB_WIDTH,
    flex: 1
  } as ViewStyle,

  TabBarContentContainerStyle: {
    // width: TAB_WIDTH,
    // flex: 1
  } as ViewStyle,

  LabelStyle: {
    fontSize: 12,
    fontFamily: fonts.regular,
    justifyContent: 'center',
    alignItems: 'center',
    // width: TAB_WIDTH,
    textTransform: 'capitalize'
  } as TextStyle,
})
