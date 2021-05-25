import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@utils'

const width = Device.screenWidth

export const styles = StyleSheet.create({

  IndicatorStyle: {
    height: 3,
    width: 107,
    backgroundColor: colors.palette.blue04,
    marginHorizontal: (width / 2 - 107) / 2,
  } as ViewStyle,

  LabelStyle: {
    fontSize: 12,
    lineHeight: 17,
    justifyContent: 'center',
    alignItems: 'center',
  } as TextStyle,

  InitialLayout: {
    width: width,
    height: 43,
  },

})
