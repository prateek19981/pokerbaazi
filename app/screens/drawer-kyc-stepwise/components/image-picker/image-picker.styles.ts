import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'

export const styles = StyleSheet.create({
  UploadBackDocument: {
    height: 110,
    flex: 1,
  } as ViewStyle,

  UploadDocumentButton: {
    flex: 1,
    height: 116,
    backgroundColor: colors.palette.greyF5,
    justifyContent: 'center',
    alignItems: 'center',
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
})
