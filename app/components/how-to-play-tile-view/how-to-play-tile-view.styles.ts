import { StyleSheet, ViewStyle } from 'react-native'
import { colors } from '@theme'
import { Device } from '@baazi-games/rn-utils-device/index'

export const styles = StyleSheet.create({
  Container: {
    elevation: 0,
    justifyContent: 'center',
    backgroundColor: colors.transparent,
    paddingHorizontal: 16,
    overflow: 'hidden',
  } as ViewStyle,

  ContentContainer: {
    flexDirection: 'row'
  } as ViewStyle,

  Arrow: {
    top: 0,
    bottom: 0,
    right: 0,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'absolute',
    zIndex: 1,
  } as ViewStyle,

  ContainerImage: {
    height: '100%',
    width: Device.screenWidth - 54,
    alignItems: 'flex-end',
    justifyContent: 'center',
    borderRadius: 10,
    overflow: 'hidden',
  } as ViewStyle,

  Magician: {
    width: 112,
    height: 112,
    paddingTop: 4
  } as ViewStyle,

})
