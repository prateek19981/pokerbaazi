import { StyleSheet } from 'react-native'
import { colors, fonts } from '@theme'

export const styles = StyleSheet.create({
  ModalContainer: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  ModalAnimationContainer: {
    justifyContent: 'flex-end',
    backgroundColor: colors.palette.white,
    borderTopRightRadius: 16,
    borderTopLeftRadius: 16,
  },
  UploadContainer: {
    padding: 16,
    paddingTop: 8,
    alignItems: 'center',
  },
  ButtonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
    width: '100%',
  },
  NoButton: {
    backgroundColor: colors.palette.blue04,
    width: '47%',
    height: 48,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 8,
  },
  YesButton: {
    borderWidth: 1,
    backgroundColor: colors.palette.white,
    borderColor: colors.palette.blue04,
    width: '47%',
    height: 48,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 8,
  },
  YesText: {
    fontSize: 16,
    fontFamily: fonts.medium,
    lineHeight: 24,
    color: colors.palette.blue04,
  },
  NoText: {
    fontSize: 16,
    fontFamily: fonts.medium,
    lineHeight: 24,
    color: colors.palette.white,
  },
  Image: {
    marginTop: 16,
    height: 72,
    width: 72,
  },
  CancelUploadTextOne: {
    marginBottom: 32,
    marginTop: 16,
    lineHeight: 21,
    fontSize: 16,
    fontFamily: fonts.medium,
    textAlign: 'center',
  },
})
