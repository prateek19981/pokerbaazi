import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { Device } from '@utils'
import { colors, fonts } from '@theme'

export const styles = StyleSheet.create({
  ModalContainerStyle: {
    flex: 0.2,
    alignSelf: 'flex-start',
    alignItems: 'center',
  } as ViewStyle,

  Container: {
    justifyContent: 'center',
    alignItems: 'center',
    width: Device.screenWidth - 30,
    backgroundColor: colors.palette.goldFB,
    borderRadius: 8,
    height: 60,
    marginHorizontal: 15,
    paddingHorizontal: 10
  } as ViewStyle,

  MessageContainer: {
    borderRadius: 8,
    height: 61,
    width: 344,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.palette.goldFB,
  } as ViewStyle,

  Message: {
    fontFamily: fonts.regular,
    color: colors.palette.white,
    fontSize: 12,
    lineHeight: 17,
    textAlign: 'center'
  } as TextStyle
})
