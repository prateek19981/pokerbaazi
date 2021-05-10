import { StyleSheet, ViewStyle, TextStyle } from 'react-native'
import { colors } from '@theme'
import { Device } from '@utils'

export const styles = StyleSheet.create({
  Container: {
    backgroundColor: colors.palette.greyF2,
    flex: 1,
  } as ViewStyle,

  LabelStyle: {
    fontSize: 12,
    marginVertical: 5,
    color: colors.palette.blue04,
    borderWidth: 1,
    borderColor: colors.palette.transparent
  } as TextStyle,

  IndicatorStyle: {
    height: 2,
    width: 94,
    marginTop: 3,
    backgroundColor: colors.palette.blue04,
    marginHorizontal: (Device.screenWidth / 3 - 10) / 6
  } as ViewStyle,

  TabBarStyle: {
    height: 43
  }
})
