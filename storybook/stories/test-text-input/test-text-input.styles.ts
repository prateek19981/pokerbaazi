import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@utils'

const hairlineWidth = StyleSheet.hairlineWidth

export const styles = StyleSheet.create({
  Container: {
    marginBottom: 20,
    // backgroundColor: colors.palette.red4E,
  } as ViewStyle,

  MessageTextInput: {
    // width: 35,
    // height: 22,
    color: colors.palette.black,
    fontSize: Device.isIOS ? 7.5 : 7.5,
    // backgroundColor: colors.palette.goldFB,
    marginHorizontal: Device.isIOS ? 4 : 5.3,
    paddingHorizontal: 0,
    paddingTop: Device.isIOS ? 8 : 0,
    paddingBottom: Device.isIOS ? 8 : 0,
    includeFontPadding: false,
    textAlignVertical: 'center',
    borderWidth: hairlineWidth
  } as TextStyle,

  MessageText: {
    minWidth: 35,
    minHeight: 22,
    color: colors.palette.black,
    fontSize: Device.isIOS ? 8 : 7.5,
    // backgroundColor: colors.palette.goldFB,
    marginHorizontal: Device.isIOS ? 4 : 7.8,
    paddingHorizontal: 0,
    paddingTop: Device.isIOS ? 8 : 7,
    paddingBottom: Device.isIOS ? 8 : 7,
    includeFontPadding: false,
    textAlignVertical: 'center',
    borderWidth: 1
  } as TextStyle,

  Reset: {
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.palette.red4E,
    margin: 5,
  } as TextStyle,

  AddText: {
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.palette.green32,
    margin: 5,
  } as TextStyle,

  Wrapper: {
    marginBottom: 10,
    justifyContent: 'space-around',
  } as ViewStyle,

  StoryDescription: {
    flex: 1,
    lineHeight: 24,
    textAlign: 'center',
    fontFamily: fonts.regular,
    marginBottom: 20,
  } as TextStyle,

  Description: {
    color: colors.palette.black,
    textAlign: 'center',
    margin: 10,
  } as TextStyle,

  ButtonText: {
    color: colors.palette.whiteFF,
  } as TextStyle,
})
