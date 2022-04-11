import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@utils'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  Container: {
    flex: 1
  } as ViewStyle,

  SuccessContainer: {
    minHeight: 400
  } as ViewStyle,

  Loader: StyleSheet.absoluteFill as ViewStyle,

  CardViewContainer: {
    marginHorizontal: 17,
    marginBottom: 17,
    marginTop: 10,
    minHeight: 150,
  } as ViewStyle,

  AddressProofContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 17,
    marginHorizontal: 17,
  } as ViewStyle,

  AddressProofDescription: {
    color: colors.palette.grey61,
    fontSize: 12,
    fontFamily: fonts.regular,
  } as TextStyle,

  AddressProofLogo: {
    marginRight: 17,
    height: 24,
    width: 24
  },

  DocumentTypeContainer: {
    marginHorizontal: 10,
  } as ViewStyle,

  StatePickerContainer: {
    marginHorizontal: 10,
    marginTop: 14
  } as ViewStyle,

  DocumentTypeErrorText: {
    fontSize: 10,
    color: colors.palette.redFF,
  } as TextStyle,

  DocumentTypeText: {
    fontSize: 10,
    fontFamily: fonts.regular,
    color: colors.palette.grey90,
  },

  PickerPlaceholderText: {
    fontSize: 12,
    textAlign: 'left',
    lineHeight: 17,
    color: colors.inverseBlackWhiteColor,
  } as TextStyle,

  PickerPlaceholderView: {
    paddingBottom: 4
  } as ViewStyle,

  PlaceholderText: {
    fontFamily: fonts.regular,
    fontSize: 12,
    lineHeight: 17,
    color: colors.palette.darkGrey
  } as TextStyle,

  ImageValidationNoteContainer: {
    alignItems: 'center',
    paddingHorizontal: 30
  } as ViewStyle,

  ImageValidationNoteNote: {
    textAlign: 'center',
    color: colors.palette.grey9E,
    fontSize: 10,
    fontFamily: fonts.regular,
  } as TextStyle,

  ImageValidationNoteDescription: {
    fontSize: 10,
    color: colors.palette.redD5,
  } as TextStyle,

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

  Placeholder: {
    fontSize: 14,
    color: colors.palette.greyBF
  } as TextStyle,

  ImagePickerContainer: {
    flexDirection: 'row',
    marginHorizontal: 16,
    marginBottom: 16,
    marginTop: 20,
    backgroundColor: colors.cardViewBackgroundColor,
  } as ViewStyle,

  Divider: {
    width: 16
  } as ViewStyle,

  DobText: {
    fontSize: 14,
    paddingHorizontal: 0,
    color: colors.palette.grey36,
  } as TextStyle,

  DobContainer: {
    marginHorizontal: 10,
    marginTop: 20,
    borderBottomColor: colors.palette.greyBF,
    paddingVertical: 0,
    paddingHorizontal: 0,
    height: 25,
    borderBottomWidth: 1,
    alignItems: 'center',
    flexDirection: 'row',
  } as ViewStyle,

  DobTextContainer: {
    marginLeft: 5
  } as ViewStyle,

  DatePickerIosContainer: {
    margin: 16,
    padding: 12
  } as ViewStyle,

  DatePickerModal: {
    justifyContent: 'center'
  } as ViewStyle,

  OverFlowHidden: {
    overflow: 'hidden'
  } as ViewStyle,

  DescriptiveText: {
    margin: 0,
    fontSize: 10,
    color: colors.palette.grey90,
    marginTop: 2,
    marginBottom: 10,
    marginLeft: 14
  } as TextStyle,

  ErrorText: {
    marginTop: 2,
    fontSize: 10,
    color: colors.palette.redFF,
    marginBottom: 10,
    marginLeft: 14
  } as TextStyle,

  PickerContainer: {
    height: Device.screenHeight - 200
  } as ViewStyle,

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
