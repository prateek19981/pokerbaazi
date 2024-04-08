import { StyleSheet } from 'react-native'
import { colors, fonts } from '@theme'

export const styles = StyleSheet.create({
  Container: {
    paddingHorizontal: 16
  },
  UploadButton: {
    height: 60,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: colors.palette.grayBE,
    backgroundColor: colors.palette.greyF2,
    borderStyle: 'dashed',
    borderRadius: 8,
    marginTop: 12,
  },
  UploadButtonDisabled: {
    borderColor: colors.palette.grayBE4,
    backgroundColor: colors.palette.greyF24,
  },
  Upload: {
    flexDirection: 'row'
  },
  UploadText: {
    color: colors.palette.gre7A7,
    fontFamily: fonts.semibold
  },
  UploadDisabled: {
    opacity: 0.4,
  },
  UploadHint: {
    fontSize: 10,
    color: colors.palette.greyA6A,
    lineHeight: 16,
    letterSpacing: 0.05
  },
  MaxLimitError: {
    color: colors.palette.redF27
  },
  FileTypeHintContainer: {
    height: 24,
    backgroundColor: colors.palette.grey39,
    flexDirection: 'row',
    borderRadius: 4,
    marginTop: 10,
    paddingHorizontal: 8,
    alignItems: 'center',
  },
  FileTypeHintError: {
    borderWidth: 1,
    borderColor: colors.palette.redD5
  },
  SupportedText: {
    fontSize: 9,
    color: colors.palette.grey909,
    fontFamily: fonts.medium,
  },
  FileTypes: {
    fontSize: 10,
    color: colors.palette.gre7A7,
    fontFamily: fonts.medium,
  },
  MediaList: {
    marginTop: 16,
    alignItems: 'center',
    justifyContent: 'center'
  },
  MediaItemContainer: {
    height: 70,
    width: 70,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: colors.palette.greyE9E,
    backgroundColor: colors.palette.blueF4,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  ImageContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 8,
    overflow: 'hidden',
    height: 62,
    width: 62,
  },
  Image: {
    height: 62,
    width: 62,
    borderRadius: 9,
  },
  CrossIcon: {
    position: 'absolute',
    top: -7,
    right: -7,
    zIndex: 5,
  },
  MediaListContentContainer: { height: 80 },
  MaxSizeError: {
    color: colors.palette.redD5,
    fontSize: 10,
    fontFamily: fonts.medium,
    lineHeight: 15,
    marginTop: 5
  }
})
