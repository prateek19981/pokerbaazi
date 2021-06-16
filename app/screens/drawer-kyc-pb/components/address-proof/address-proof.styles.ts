import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'

const FontSizeAndFamily = { fontSize: 12, fontFamily: fonts.regular }

const SubFontSizeAndFamily = {
  fontSize: 10,
  fontFamily: fonts.regular,
}
const middle = {
  justifyContent: 'center',
  alignItems: 'center',
}

export const styles = StyleSheet.create({
  Container: {
    flexGrow: 1,
  } as ViewStyle,

  Loader: {
    zIndex: 1,
    ...StyleSheet.absoluteFillObject,
  } as ViewStyle,

  CardViewContainer: {
    marginHorizontal: 17,
    marginVertical: 17,
  } as ViewStyle,

  AddressProofContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 17,
    marginHorizontal: 17,
  } as ViewStyle,

  AddressProofDescription: {
    color: colors.palette.grey61,
    ...FontSizeAndFamily,
  } as TextStyle,

  AddressProofLogo: {
    marginRight: 17,
  },

  DocumentTypeContainer: {
    marginHorizontal: 10,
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

  ViewContainer: {
    borderBottomWidth: 1,
    borderBottomColor: colors.palette.greyBF,
    paddingVertical: 5,
    marginBottom: 1
  } as ViewStyle,

  PlaceholderText: {
    fontFamily: fonts.regular,
    fontSize: 12,
    lineHeight: 17,
    color: colors.palette.darkGrey
  } as TextStyle,

  InputAndroidPicker: {
    fontFamily: fonts.regular,
    fontSize: 16,
    color: colors.palette.darkGrey,
    marginBottom: 0,
    height: 24
  } as TextStyle,

  InputAndroidContainer: {
    zIndex: 10,
    marginRight: 40,
    borderWidth: 1,
    borderColor: colors.palette.transparent
  } as ViewStyle,

  BottomBorder: {
    borderBottomWidth: 1.5,
    borderBottomColor: colors.palette.greyDB,
  } as ViewStyle,

  Placeholder: {
    fontSize: 12,
    borderBottomColor: colors.palette.greyBF
  } as TextStyle,

  UploadDocumentContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 32,
    marginBottom: 6,
    marginHorizontal: 14,
  } as ViewStyle,

  UploadFrontDocument: {
    flex: 1,
    marginRight: 15
  } as ViewStyle,

  UploadDocumentButton: {
    flex: 1,
    height: 116,
    backgroundColor: colors.palette.greyF5,
    ...middle,
    borderRadius: 5,
    borderColor: colors.palette.greyC5,
    borderWidth: 1,
    overflow: 'hidden',
  } as ViewStyle,

  UploadDocumentButtonBorder: {
    borderStyle: 'dashed',
  },

  UploadDocumentUploadedImage: {
    resizeMode: 'cover',
    height: '100%',
    width: '100%',
  } as ImageStyle,

  UploadDocumentButtonTitle: {
    color: colors.palette.blue04,
    fontSize: 12,
    fontFamily: fonts.regular,
    marginHorizontal: 8,
    marginTop: 18,
  } as TextStyle,

  ErrorText: {
    marginTop: 2,
    fontSize: 10,
    color: colors.palette.redFF,
    textAlign: 'center'
  } as TextStyle,

  UploadBackDocument: {
    flex: 1,
    marginLeft: 15
  } as ViewStyle,

  ImageValidationNoteContainer: {
    alignItems: 'center',
    paddingHorizontal: 30
  } as ViewStyle,

  ImageValidationNoteNote: {
    textAlign: 'center',
    color: colors.palette.grey9E,
    ...SubFontSizeAndFamily,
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
  } as ViewStyle,

  VerificationButtonTitle: {
    fontSize: 16,
    color: colors.palette.white,
    fontFamily: fonts.regular,
  } as TextStyle,

  UnderProcessCardView: {
    backgroundColor: colors.palette.white,
    borderRadius: 8,
    marginHorizontal: 15,
    marginTop: 15,
    height: 66,
    borderColor: colors.palette.goldFB,
    borderWidth: 1,
    shadowColor: colors.palette.shadowColor,
  } as ViewStyle,

  UnderProcessCardContainer: {
    alignItems: 'center',
    flexDirection: 'row',
    marginHorizontal: 16,
    flex: 1,
    justifyContent: 'space-between',
  } as ViewStyle,

  CardIconText: {
    flexDirection: 'row',
    alignItems: 'center',
  } as ViewStyle,

  CardTextContainer: {
    lineHeight: 24,
    marginLeft: 11,
  } as ViewStyle,

  CardTextOne: {
    fontSize: 12,
    fontFamily: fonts.regular,
    color: colors.palette.grey61,
  } as TextStyle,

  CardTextTwo: {
    fontSize: 12,
    fontFamily: fonts.regular,
    color: colors.palette.greyB3,
  } as TextStyle,

  PickerPlaceholderText: {
    fontSize: 12,
    textAlign: 'left',
    lineHeight: 17
  } as TextStyle,

  PickerPlaceholderView: {
    paddingBottom: 4
  } as ViewStyle,
})
