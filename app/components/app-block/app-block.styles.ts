import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@utils'

export const styles = StyleSheet.create({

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
    marginTop: 38,
    backgroundColor: colors.palette.white,
    marginHorizontal: 16,
    borderRadius: 16
  } as ViewStyle,

  InfoContainer: {
    alignItems: 'center',
    marginTop: 50,
    marginBottom: 30,
    marginHorizontal: 20,
    minHeight: Device.verticalScale(100),
    justifyContent: 'space-between'
  } as ViewStyle,

  TitleText: {
    fontFamily: fonts.medium,
    color: colors.palette.black00,
    fontSize: 18,
    lineHeight: 24,
    marginBottom: 12,
    textAlign: 'center'
  } as TextStyle,

  InfoText: {
    fontFamily: fonts.regular,
    color: colors.palette.black00,
    fontSize: 14,
    lineHeight: 19,
    marginBottom: 11,
    textAlign: 'center'
  } as TextStyle,

  NoteText: {
    fontFamily: fonts.regular,
    color: colors.palette.redC6B,
    fontSize: 10,
    lineHeight: 13,
    marginBottom: 11,
    textAlign: 'center'
  } as TextStyle,

  ButtonWrapper: {
    flexDirection: 'row'
  } as ViewStyle,

  ButtonContainer: {
    height: 40,
    borderRadius: 5,
    justifyContent: 'center',
    alignItems: 'center',
    flex: 1,
    backgroundColor: colors.palette.blue04
  } as ViewStyle,

  ButtonContainerSecondary: {
    marginLeft: 20,
    height: 40,
    borderRadius: 5,
    justifyContent: 'center',
    alignItems: 'center',
    flex: 1,
    backgroundColor: colors.palette.blue04
  } as ViewStyle,

  OpenSettingsButton: {
    height: 40,
    borderRadius: 5,
    justifyContent: 'center',
    alignItems: 'center',
    flex: 1,
    borderWidth: 1,
    borderColor: colors.palette.blue04
  } as ViewStyle,

  OpenSettingsButtonText: {
    fontFamily: fonts.regular,
    color: colors.palette.blue04,
    fontSize: 12,
    fontWeight: '500'
  } as TextStyle,

  ButtonText: {
    fontFamily: fonts.regular,
    color: colors.palette.white,
    fontSize: 12,
    fontWeight: '500'
  } as TextStyle
})
