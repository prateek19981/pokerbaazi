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
  Flex: {
    flex: 1,
  },
  PlusButtonPosition: {
    marginRight: 7,
  } as ViewStyle,

  DocumentNumberText: {
    fontSize: 10,
    fontFamily: fonts.regular,
    color: colors.palette.grey90,
    marginLeft: 10,
    // marginTop: 5
  },

  BackSideButtonPosition: {
    marginRight: 8,
  } as ViewStyle,

  UploadDocumentWrapperBorder: {
    borderStyle: 'dashed',
  },

  AddressProofDescription: {
    color: colors.palette.grey61,
    ...FontSizeAndFamily,
  } as TextStyle,

  AddressProofLogo: {
    marginRight: 17,
  },

  DocumentTypeButtonIcon: {
    width: 16,
    paddingHorizontal: 7,
  } as ViewStyle,

  AddressProofWrapper: {
    flexDirection: 'row',
    marginVertical: 17,
    marginHorizontal: 17,
    alignItems: 'center',
  } as ViewStyle,

  AddressVerificationAddressLogo: {
    marginHorizontal: 16,
  } as ImageStyle,

  AddressVerificationAddressNumber: {
    color: colors.palette.greyB3,
    ...FontSizeAndFamily,
  } as TextStyle,

  AddressVerificationButtonTitle: {
    ...FontSizeAndFamily,
    fontSize: 16,
    color: colors.palette.white,
  } as TextStyle,

  AddressVerificationButtonWrapper: {
    backgroundColor: colors.palette.blue04,
    borderRadius: 5,
    height: 50,
    ...middle,
    marginHorizontal: 15,
    marginTop: 37,
  } as ViewStyle,

  AddressVerificationVerificationLogo: {
    marginHorizontal: 17,
    alignSelf: 'flex-end',
  } as ImageStyle,

  AddressVerificationVerificationMark: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    flex: 1,
  } as ViewStyle,

  AddressVerificationVerificationText: {
    color: colors.palette.grey61,
    ...FontSizeAndFamily,
  } as TextStyle,

  AddressVerificationWrapper: {
    flexDirection: 'row',
    borderColor: colors.palette.green22,
    borderRadius: 8,
    height: 66,
    alignItems: 'center',
    marginVertical: 12,
    marginHorizontal: 15,
    borderWidth: 1,
    backgroundColor: colors.palette.white,
  } as ViewStyle,

  DocumentTypeButtonBorderChecked: {
    borderColor: colors.palette.blue04,
  } as ViewStyle,

  DocumentTypeButtonButtonBorder: {
    flex: 1,
    flexDirection: 'row',
    borderRadius: 6,
    borderWidth: 1,
    borderColor: colors.palette.greyA2,
    ...middle,
  } as ViewStyle,

  DocumentTypeButtonButtonWrapper: {
    height: 31,
    marginLeft: 14,
  } as ViewStyle,

  DocumentTypeButtonTitle: {
    color: colors.palette.grey9E,
    fontSize: 12,
    fontFamily: fonts.light,
    marginHorizontal: 8,
  } as TextStyle,

  DocumentTypeButtonTitleChecked: {
    color: colors.palette.blue04,
  } as TextStyle,

  DocumentTypeButtonWrapper: {
    flexDirection: 'row',
    justifyContent: 'center',
    flex: 1.2,
    marginBottom: 17,
  } as ViewStyle,

  ImageValidationNoteDescription: {
    fontSize: 10,
    color: colors.palette.redD5,
  } as TextStyle,

  ImageValidationNoteNote: {
    color: colors.palette.grey9E,
    ...SubFontSizeAndFamily,
  } as TextStyle,

  ImageValidationNoteSubDescription: {
    color: colors.palette.redD5,
    ...SubFontSizeAndFamily,
  } as TextStyle,

  ImageValidationNoteWrapper: {
    alignItems: 'center',
  } as ViewStyle,

  SelectDocumentDescription: {
    flex: 1,
    color: colors.palette.grey61,
    ...FontSizeAndFamily,
  } as TextStyle,

  SelectDocumentWrapper: {
    marginHorizontal: 14,
    flexDirection: 'row',
    alignItems: 'center',
  } as ViewStyle,

  Container: {
    marginHorizontal: 17,
    marginVertical: 17,
  } as ViewStyle,

  UploadDocumentButton: {
    flex: 1,
    backgroundColor: colors.palette.greyF5,
    ...middle,
    borderRadius: 5,
    borderColor: colors.palette.greyC5,
    borderWidth: 1,
    overflow: 'hidden',
  } as ViewStyle,

  UploadDocumentButtonTitle: {
    color: colors.palette.blue04,
    fontSize: 12,
    fontFamily: fonts.regular,
    marginHorizontal: 8,
    marginTop: 18,
  } as TextStyle,

  UploadDocumentUploadedImage: {
    resizeMode: 'cover',
    height: '100%',
    width: '100%',
  } as ImageStyle,

  UploadDocumentWrapper: {
    flexDirection: 'row',
    justifyContent: 'center',
    height: 102,
    marginVertical: 19,
    marginHorizontal: 14,
  } as ViewStyle,

  VerificationButtonTitle: {
    fontSize: 16,
    color: colors.palette.white,
    fontFamily: fonts.regular,
  } as TextStyle,
  VerificationButtonWrapper: {
    marginTop: 20,
    marginBottom: 16,
    marginHorizontal: 15,
    borderRadius: 5,
    height: 50,
    backgroundColor: colors.palette.green22,
    ...middle,
  } as ViewStyle,

  Wrapper: {
    backgroundColor: colors.palette.greyF2,
  } as ViewStyle,
})

export const pickerSelectStyles = StyleSheet.create({
  inputIOS: {
    fontSize: 12,
    color: colors.palette.black00,
    marginVertical: 5,
    lineHeight: 15,
    textAlign: "left"
  },
  inputAndroid: {
    fontSize: 12,
    color: colors.palette.black00,
    marginVertical: 5,
    lineHeight: 15,
    textAlign: "left"
  }
})
