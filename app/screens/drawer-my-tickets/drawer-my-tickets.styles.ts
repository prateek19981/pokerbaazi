import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@utils'

const TAB_WIDTH = Device.screenWidth / 2
const TAB_INDICATOR_WIDTH = 94
const TAB_INDICATOR_MARGIN = (TAB_WIDTH - TAB_INDICATOR_WIDTH) / 2

export const styles = StyleSheet.create({
  Container: {
    backgroundColor: colors.palette.greyF2,
    flex: 1,
    height: '100%',
    padding: 0,
  } as ViewStyle,

  IndicatorStyle: {
    height: 2,
    width: TAB_INDICATOR_WIDTH,
    marginTop: 3,
    backgroundColor: colors.palette.blue04,
    marginHorizontal: TAB_INDICATOR_MARGIN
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
