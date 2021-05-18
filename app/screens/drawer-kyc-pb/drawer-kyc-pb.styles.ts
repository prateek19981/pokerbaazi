import { StyleSheet, ViewStyle, TextStyle } from 'react-native'
import { colors } from '@theme'
import { Device } from '@utils'

const TAB_WIDTH = Device.screenWidth / 3
const TAB_INDICATOR_WIDTH = 80
const TAB_INDICATOR_MARGIN = (TAB_WIDTH - TAB_INDICATOR_WIDTH) / 2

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
    width: TAB_INDICATOR_WIDTH,
    marginTop: 3,
    backgroundColor: colors.palette.blue04,
    marginHorizontal: TAB_INDICATOR_MARGIN
  } as ViewStyle,

  TabBarStyle: {
    height: 43
  }
})
