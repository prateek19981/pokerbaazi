import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '../../utils/device'

const TAB_WIDTH = Device.screenWidth / 2
const TAB_INDICATOR_WIDTH = 80
const TAB_INDICATOR_MARGIN = (TAB_WIDTH - TAB_INDICATOR_WIDTH) / 2

export const styles = StyleSheet.create({
  Container: {
    backgroundColor: colors.palette.greyF2,
    flex: 1,
    height: '100%',
    padding: 0,
  } as ViewStyle,

  IndicatorStyle: {
    backgroundColor: colors.palette.blue04,
    width: TAB_INDICATOR_WIDTH,
    marginHorizontal: TAB_INDICATOR_MARGIN,
  },

  TabBarContentContainerStyle: {
    width: TAB_WIDTH,
  } as ViewStyle,

  LabelStyle: {
    fontSize: 12,
    fontFamily: fonts.regular,
    justifyContent: 'center',
    alignItems: 'center',
    width: TAB_WIDTH,
  },

})
