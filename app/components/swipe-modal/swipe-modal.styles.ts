import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@utils'

export const styles = StyleSheet.create({
  Container: {
    position: 'absolute',
    zIndex: 10,
    height: '100%',
    width: '100%',
    elevation: 5,
    overflow: 'hidden',
    opacity: 0
  } as ViewStyle,

  SubContainer: {
    flex: 1,
    justifyContent: 'center',
    transform: [{ translateY: 0 }]
  } as ViewStyle,

  ModalBackground: {
    position: 'absolute',
    top: 0,
    left: 0,
    height: '100%',
    width: '100%',
  } as ViewStyle,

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

  LoaderContainer: {
    flex: 1,
    backgroundColor: colors.palette.black2F,
    width: Device.screenWidth * 0.8,
    justifyContent: 'center',
    alignItems: 'center',
  } as ViewStyle,

})
