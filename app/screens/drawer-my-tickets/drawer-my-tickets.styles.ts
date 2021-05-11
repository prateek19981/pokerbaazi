import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@utils'

export const styles = StyleSheet.create({
  Container: {
    backgroundColor: colors.palette.greyF2,
    flex: 1,
    height: '100%',
    padding: 0,
  } as ViewStyle,

  IndicatorStyle: {
    height: 2,
    width: 94,
    marginTop: 3,
    backgroundColor: colors.palette.blue04,
    marginHorizontal: (Device.screenWidth / 7.5)
  } as ViewStyle,

  TabBarStyle: {
    elevation: 4.5,
    height: 43,
    backgroundColor: colors.palette.white,
    borderRadius: 0,
    shadowColor: colors.palette.shadowColor,
    shadowOffset: {
      width: 0,
      height: 0,
    },
    shadowOpacity: 0.1,
    shadowRadius: 6,
  } as ViewStyle,

  TextStyle: {
    fontSize: 12,
    marginVertical: 5,
    color: colors.palette.blue04,
    borderWidth: 1,
    borderColor: colors.palette.transparent
  } as TextStyle,

})
