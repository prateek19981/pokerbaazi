import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '../../../../../app/theme'

const FontSizeAndFamily = { fontSize: 12, fontFamily: fonts.regular }
const SubFontSizeAndFamily = {
  fontSize: 10,
  fontFamily: fonts.regular,
}
const middle = {
  justifyContent: 'center',
  alignItems: 'center',
}

export default StyleSheet.create({
  Flex: {
    flex: 1,
  },
  PlusButtonPosition: {
    marginRight: 7,
  } as ViewStyle,

  BackSideButtonPosition: {
    marginRight: 8,
  } as ViewStyle,

  UploadDocumentWrapperBorder: {
    borderStyle: 'dashed',
  },
  AddressProofDescription: {
    color: colors.palette.grey_6FC,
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
    color: colors.palette.grey_B3,
    ...FontSizeAndFamily,
  } as TextStyle,

  AddressVerificationButtonTitle: {
    ...FontSizeAndFamily,
    fontSize: 16,
    color: colors.palette.white,
  } as TextStyle,

  AddressVerificationButtonWrapper: {
    backgroundColor: colors.palette.blue_04,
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
    color: colors.palette.grey_6FC,
    ...FontSizeAndFamily,
  } as TextStyle,

  AddressVerificationWrapper: {
    flexDirection: 'row',
    borderColor: colors.palette.green_22,
    borderRadius: 8,
    height: 66,
    alignItems: 'center',
    marginVertical: 12,
    marginHorizontal: 15,
    borderWidth: 1,
    backgroundColor: colors.palette.white,
  } as ViewStyle,

  DocumentTypeButtonBorderChecked: {
    borderColor: colors.palette.blue_04,
  } as ViewStyle,

  DocumentTypeButtonButtonBorder: {
    flex: 1,
    flexDirection: 'row',
    borderRadius: 6,
    borderWidth: 1,
    borderColor: colors.palette.grey_ADA,
    ...middle,
  } as ViewStyle,

  DocumentTypeButtonButtonWrapper: {
    height: 31,
    marginLeft: 14,
  } as ViewStyle,

  DocumentTypeButtonTitle: {
    color: colors.palette.grey_9E,
    fontSize: 12,
    fontFamily: fonts.light,
    marginHorizontal: 8,
  } as TextStyle,

  DocumentTypeButtonTitleChecked: {
    color: colors.palette.blue_04,
  } as TextStyle,

  DocumentTypeButtonWrapper: {
    flexDirection: 'row',
    justifyContent: 'center',
    flex: 1.2,
  } as ViewStyle,

  ImageValidationNoteDescription: {
    color: colors.palette.red_D5,
  } as TextStyle,

  ImageValidationNoteNote: {
    color: colors.palette.grey_9E,
    ...SubFontSizeAndFamily,
  } as TextStyle,

  ImageValidationNoteSubDescription: {
    color: colors.palette.red_D5,
    ...SubFontSizeAndFamily,
  } as TextStyle,

  ImageValidationNoteWrapper: {
    alignItems: 'center',
  } as ViewStyle,

  SelectDocumentDescription: {
    flex: 1,
    color: colors.palette.grey_6FC,
    ...FontSizeAndFamily,
  } as TextStyle,

  SelectDocumentWrapper: {
    marginHorizontal: 14,
    flexDirection: 'row',
    alignItems: 'center',
  } as ViewStyle,

  SubWrapper: {
    marginHorizontal: 17,
    marginVertical: 17,
    backgroundColor: colors.palette.white,
  } as ViewStyle,

  UploadDocumentButton: {
    flex: 1,
    backgroundColor: colors.palette.grey_F8,
    ...middle,
    borderRadius: 5,
    borderColor: colors.palette.grey_C1,
    borderWidth: 1,
    overflow: 'hidden',
  } as ViewStyle,

  UploadDocumentButtonTitle: {
    color: colors.palette.blue_04,
    fontSize: 12,
    fontFamily: fonts.light,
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
    backgroundColor: colors.palette.green_22,
    ...middle,
  } as ViewStyle,
  Wrapper: {
    backgroundColor: colors.palette.grey_F2,
  } as ViewStyle,
})
