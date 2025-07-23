import { colors, fonts } from '@theme'
import { Device } from '@utils'
import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'

const CONTAINER_MARGIN_TOP = Device.isIOS ? Device.statusBarHeight * 1.5 : Device.statusBarHeight * 3
const IMAGE_SIZE = 24
const LINE_HEIGHT = 50

export const styles = StyleSheet.create({

  ModalContainerStyle: {
    alignSelf: 'center',
    alignItems: 'center',
    justifyContent: 'flex-end',
    paddingTop: CONTAINER_MARGIN_TOP,
    paddingBottom: 20
  } as ViewStyle,

  ContentContainer: {
    overflow: 'hidden',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: 12,
    borderTopLeftRadius: 12,
    borderTopRightRadius: 12,
    borderColor: colors.palette.green1DA
  } as ViewStyle,

  NotificationContainer: {
    justifyContent: 'center',
    alignItems: 'center'

  } as ViewStyle,

  ContentContainerAndroid: {
    backgroundColor: colors.palette.blackT80
  } as ViewStyle,

  ModalStyle: {
    height: null
  } as ViewStyle,

  Image: {
    width: IMAGE_SIZE,
    height: IMAGE_SIZE,
    marginHorizontal: 12
  } as ImageStyle,

  Line: {
    width: 1,
    height: LINE_HEIGHT,
    backgroundColor: colors.palette.green1DA
  } as ViewStyle,

  InnerContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  } as ViewStyle,

  Message: {
    paddingHorizontal: 10,
    fontFamily: fonts.medium,
    color: colors.palette.white,
    fontSize: 12,
    lineHeight: 15
  } as TextStyle
})
