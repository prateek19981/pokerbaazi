import { colors, fonts } from '@theme'
import { Device } from '@utils'
import { StyleSheet, TextStyle, ViewStyle } from 'react-native'

export const WIDTH = Device.screenWidth
export const HEIGHT = Device.screenHeight
export const HEIGHT_SCALE  = Device.windowHeight / 800
export const WIDTH_SCALE = Device.windowWidth / 360

export const styles = StyleSheet.create({
  Container: {
    flex: 1,
    backgroundColor: colors.palette.blue01F
  } as ViewStyle,

  HeaderTitle: {
    fontSize: 16
  } as TextStyle,

  ContentContainer: {
    flexGrow: 1
  } as ViewStyle,

  HeaderContainer: {
    backgroundColor: colors.palette.black00
  } as ViewStyle,

  SpacePaginationContainer: {
    bottom: 0
  } as ViewStyle,

  SceneContainerStyle: {
    backgroundColor: colors.palette.blue01F
  },
  TabBarIndicatorContainerStyle: {
    overflow: 'hidden',
    backgroundColor: colors.palette.black00
  } as ViewStyle,

  TabBarLabelContainer: {
    alignItems: 'center'
  } as ViewStyle,

  TabBarLabel: {
    fontSize: 16,
    fontFamily: fonts.regular,
    color: colors.palette.grey646
  } as TextStyle,

  TabBarLabelFocused: {
    fontSize: 16,
    fontFamily: fonts.medium,
    color: colors.palette.white,
    marginHorizontal: -2
  } as TextStyle,

  TabBarStyle: {
    height: 44
  } as ViewStyle,

  TabBarIndicatorStyle: {
    backgroundColor: colors.palette.white,
    height: 2,
    borderTopRightRadius: 4,
    borderTopLeftRadius: 4,
    width: '50%',
  } as ViewStyle

})
