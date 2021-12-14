import { StyleSheet, ViewStyle, ImageStyle, TextStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@utils'

export const styles = StyleSheet.create({
  ModalContainer: {
    zIndex: 100,
    height: '100%',
    width: '100%',
    elevation: 50,
    backgroundColor: colors.palette.transparent,
  } as ViewStyle,
  Container: {
    // display: 'none',
    backgroundColor: colors.palette.transparent,
    // zIndex: 10,
    height: '100%',
    width: '100%',
    // elevation: 5,
    //    overflow: 'hidden',
    justifyContent: 'center',
  } as ViewStyle,

  ModalBackground: {
    position: 'absolute',
    top: 0,
    left: 0,
    height: '100%',
    width: '100%',
  } as ViewStyle,
})
