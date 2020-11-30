import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@utils'

export const styles = StyleSheet.create({
  ModalContainer: {
  } as ViewStyle,

  Container: {
    // marginBottom: 500
  } as ViewStyle,

  AlertIconContainer: {
    alignItems: 'center',
    position: 'absolute',
    right: 0,
    left: 0,
    zIndex: 1
  } as ViewStyle,

  AlertInfoContainer: {
    marginTop: 33,
    backgroundColor: colors.palette.white,
    marginHorizontal: 16,
    borderRadius: 16
  } as ViewStyle,

  InfoContainer: {
    alignItems: 'center',
    minHeight: 100,
    marginTop: 50,
    marginBottom: 30,
    marginHorizontal: 16,
  } as ViewStyle,

  TitleText: {
    fontFamily: fonts.medium,
    color: colors.palette.black00,
    fontSize: 18,
    lineHeight: 24,
    marginBottom: 19
  } as TextStyle,

  InfoText: {
    fontFamily: fonts.regular,
    color: colors.palette.black00,
    fontSize: 14,
    lineHeight: 20,
    marginBottom: 21,
    textAlign: 'center'
  } as TextStyle,

  NoteText: {
    fontFamily: fonts.regular,
    color: colors.palette.redC6B,
    fontSize: 10,
    lineHeight: 15,
    marginBottom: 28
  } as ViewStyle,

  ButtonContainer: {
    height: 40,
    borderRadius: 5,
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
    backgroundColor: colors.palette.blue04
  } as ViewStyle,

  ButtonText: {
    fontFamily: fonts.regular,
    color: colors.palette.white,
    fontSize: 16
  } as TextStyle
})
