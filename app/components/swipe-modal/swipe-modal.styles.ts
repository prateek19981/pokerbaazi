import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@utils'

export const styles = StyleSheet.create({
  Container: {
    position: 'absolute',
    zIndex: 20,
    height: Device.windowHeight - (Device.tabBarHeight + Device.statusBarHeight),
    width: Device.windowWidth,
    elevation: 5,
    overflow: 'hidden',
  } as ViewStyle,

  SubContainer: {
    flex: 1,
    justifyContent: 'center',
  },

  ModalBackground: {
    position: 'absolute',
    top: 0,
    left: 0,
    height: '100%',
    width: '100%',
  },

  CloseButtonContainer: {
    backgroundColor: colors.palette.grey9D,
    height: 4,
    width: 32,
    borderRadius: 5,
    margin: 6,
    alignSelf: 'center',
  } as ViewStyle,

  ModalHeaderContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 10,
    paddingHorizontal: 20,
    backgroundColor: colors.palette.white,
  } as ViewStyle,

  ModalHeaderTitle: {
    fontSize: 16,
    color: colors.palette.black24,
    fontFamily: fonts.medium,
  } as TextStyle,
})
