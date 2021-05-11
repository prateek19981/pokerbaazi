import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@utils'

export const styles = StyleSheet.create({

  TextStyle: {
    fontSize: 12,
    lineHeight: 17,
    marginVertical: 5,
    fontFamily: fonts.medium
  } as TextStyle,

  IndicatorStyle: {
    height: 3,
    width: 52,
    marginTop: 3,
    backgroundColor: colors.palette.blue67,
    marginHorizontal: (Device.screenWidth / 2 - 10) / 2.7
  } as ViewStyle,

  TabBarStyle: {
    height: 43
  }
})
