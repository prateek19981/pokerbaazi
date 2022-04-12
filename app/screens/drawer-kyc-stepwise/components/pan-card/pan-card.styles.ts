import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'

export const styles = StyleSheet.create({
  Container: {
    flex: 1
  } as ViewStyle,

  CardViewContainer: {
    marginHorizontal: 17,
    marginBottom: 17,
    marginTop: 10,
    minHeight: 150
  } as ViewStyle,

  PanTextContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 17,
    marginHorizontal: 17,
  } as ViewStyle,

  PanDetails: {
    color: colors.palette.grey61,
    fontSize: 12,
    fontFamily: fonts.regular,
  } as TextStyle,

  PanLogo: {
    marginRight: 17,
    height: 24,
    width: 24
  },

  Placeholder: {
    fontSize: 14,
    color: colors.palette.greyBF
  } as TextStyle,

  DobText: {
    fontSize: 14,
    paddingHorizontal: 0,
    color: colors.palette.grey36,
  } as TextStyle,

  DobContainer: {
    margin: 10,
    marginTop: 20,
    borderBottomColor: colors.palette.greyBF,
    paddingVertical: 0,
    paddingHorizontal: 0,
    height: 25,
    borderBottomWidth: 1,
    alignItems: 'center',
    flexDirection: 'row'
  } as ViewStyle,

  DobTextContainer: {
    marginLeft: 5
  } as ViewStyle,

  DatePickerIosContainer: {
    margin: 16,
    padding: 12
  } as ViewStyle,

  ImagePickerContainer: {
    flexDirection: 'row',
    marginHorizontal: '23%',
    marginBottom: 16,
    marginTop: 20
  } as ViewStyle,

  VerificationButtonContainer: {
    marginVertical: 20,
    marginHorizontal: 15,
  } as ViewStyle,

  NextButtonContainer: {
    borderRadius: 5,
    height: 50,
    backgroundColor: colors.palette.green22,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 0,
    width: '100%'
  } as ViewStyle,

  NextButtonDisabledContainer: {
    borderRadius: 5,
    height: 50,
    backgroundColor: colors.palette.grayE3,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 0,
    width: '100%'
  } as ViewStyle,

  VerificationButtonTitle: {
    fontSize: 16,
    color: colors.palette.white,
    fontFamily: fonts.regular,
  } as TextStyle,

  VerificationDisabledButtonTitle: {
    fontSize: 16,
    color: colors.palette.greyA8,
    fontFamily: fonts.regular,
  } as TextStyle,

  NoteText: {
    textAlign: 'center',
    fontSize: 15,
    color: colors.palette.greyFC,
    fontFamily: fonts.regular
  } as TextStyle,

  ErrorCommentText: {
    textAlign: 'center',
    fontSize: 10,
    color: colors.palette.redD5,
    fontFamily: fonts.regular,
    marginBottom: 2
  } as TextStyle
})
