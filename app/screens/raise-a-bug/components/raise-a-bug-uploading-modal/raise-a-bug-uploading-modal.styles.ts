import { StyleSheet } from 'react-native'
import { colors, fonts } from '@theme'

export const styles = StyleSheet.create({
  ProgressStyle: {
    backgroundColor: colors.palette.blue04,
  },
  UploadingDocsText: {
    fontFamily: fonts.medium,
    fontSize: 16,
    marginBottom: 17
  },

  CrossContainer: {
    position: 'absolute',
    right: 14,
    top: 19,
    paddingHorizontal: 5,
    zIndex: 2,
  },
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
  SuccessText: {
    fontSize: 16,
    fontFamily: fonts.bold,
    color: colors.palette.black212,
    letterSpacing: 0.24,
    lineHeight: 24,
  },
  SubmissionDate: {
    color: colors.palette.grey909,
    fontSize: 12,
  },
  SuccessInfo: {
    color: colors.palette.grey646,
    fontSize: 14,
    textAlign: 'center',
    lineHeight: 21,
  },
  TableButton: {
    position: 'absolute',
    bottom: 60,
  },
  SuccessViewContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 28,
    paddingBottom: 100,
  },
  UploaderContainer: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  LoaderContainer: {
    ...StyleSheet.absoluteFillObject,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.palette.white,
    paddingHorizontal: 28,
    paddingBottom: 100,
  },
  SuccessContainer: { marginVertical: 16, alignItems: 'center', justifyContent: 'center' },
  FailureContainer: { marginBottom: 8, alignItems: 'center', justifyContent: 'center' },

  UploadContainer: {
    padding: 16,
    paddingTop: 8,
    alignItems: 'center',
  },
  CancelUploadTextOne: {
    marginBottom: 32,
    marginTop: 16,
    lineHeight: 21,
    fontSize: 16,
    fontFamily: fonts.medium,
    textAlign: 'center',
  },
  CancelUploadTextTwo: {
    marginBottom: 32,
    marginTop: 16,
    lineHeight: 21,
    fontSize: 16,
    fontFamily: fonts.medium,
    textAlign: 'center',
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
  ProgressContainer: {
    padding: 16,
    marginBottom: 37,
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  LottieBackgroundContainer: {
    height: 140,
    width: 140,
    justifyContent: 'center',
    alignItems: 'center'
  },
  LottieBackground: {
    position: 'absolute',
    bottom: 20,
    height: 37,
    aspectRatio: 1,
    borderRadius: 37,
    backgroundColor: colors.palette.blueF4,
    transform: [{ scaleX: 3 }, { scaleY: 1.5 }],
  },
  Lottie: {
    height: 72,
    width: 72
  },
  CountText: {
    fontFamily: fonts.medium,
    fontSize: 12
  },
})
