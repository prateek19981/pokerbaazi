import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors } from '@theme'
import { ImageStyle } from 'react-native-fast-image'

export const styles = StyleSheet.create({
  Container: {
    flex: 1
  } as ViewStyle,

  KeyboardAvoidingView: {
    flex: 1
  } as ViewStyle,

  NextButtonContainer: {
    borderRadius: 4,
    minHeight: 35,
    backgroundColor: colors.palette.blue04,
    justifyContent: 'center',
    alignItems: 'center',
    width: 172
  } as ViewStyle,

  NextButtonContainerDisabled: {
    backgroundColor: colors.palette.greyA6A,
    justifyContent: 'center',
    alignItems: 'center',
  } as ViewStyle,

  NextText: {
    color: colors.palette.white,
    fontSize: 16,
  } as TextStyle,

  DisabledTitleStyle: {
    color: colors.palette.white
  } as TextStyle,

  CardView: {
    minHeight: 122,
    marginHorizontal: 16,
    shadowColor: colors.palette.black,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
    marginTop: 56,
  } as ViewStyle,

  InputContainer: {
    paddingHorizontal: 6
  } as ViewStyle,

  NoteContainer: {
    height: 24,
    borderLeftWidth: 1,
    backgroundColor: colors.palette.greyF2,
    marginHorizontal: 16,
    marginTop: 20,
    justifyContent: 'center',
    paddingHorizontal: 8,
    borderColor: colors.palette.redF27
  } as ViewStyle,

  NoteText: {
    fontSize: 12,
    color: colors.palette.gre7A7
  } as TextStyle,

  ImageContainer: {
    alignItems: 'center',
    marginTop: 54
  } as ViewStyle,

  BonusImage: {
    height: 291,
    width: 344
  } as ImageStyle,

  SubmitButton: {
    height: 76,
    backgroundColor: colors.palette.white,
    position: 'absolute',
    bottom: 0,
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center'
  }
})
