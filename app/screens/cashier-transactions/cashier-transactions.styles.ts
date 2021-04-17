import { StyleSheet, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@utils'

const TAB_WIDTH = 80

export const styles = StyleSheet.create({
  Container: {
    backgroundColor: colors.palette.greyF2,
    flex: 1,
  } as ViewStyle,

  LoaderContainer: {
    ...StyleSheet.absoluteFillObject,
    zIndex: 13,
    elevation: 5
  } as ViewStyle,

  NavigationContainer: {
    flex: 1,
    height: 43,
  } as ViewStyle,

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

  IconStyle: {
    height: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },

})
