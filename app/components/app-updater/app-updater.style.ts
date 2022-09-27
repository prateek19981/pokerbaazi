import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'
import { Device } from '@utils'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({

  SwipeContentStyle: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  AnimatedContainerStyle: {
    flex: 0.8,
  },

  ProgressBarContainer: {
    width: Device.screenWidth,
    alignItems: 'center',
    justifyContent: 'center',
  } as TextStyle,

  DownloadProgressContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: 10,
  },

  UpdateStatus: {
    fontFamily: fonts.regular,
    fontSize: 14,
    color: colors.inverseBlackWhiteColor,
    textAlign: 'center',
  },

  UpdateStatusProgress: {
    fontFamily: fonts.regular,
    fontSize: 14,
    color: colors.inverseBlackWhiteColor,
    textAlign: 'center',
    width: 50,
  },

  ContainerProgress: {
    borderRadius: 7,
    borderWidth: 1,
    borderColor: colors.inverseBlackWhiteColor,
    backgroundColor: colors.palette.transparent,
    marginBottom: 20
  },

  Progress: {
    borderRadius: 7,
    backgroundColor: colors.inverseBlackWhiteColor,
  },

  // Changelog styles
  UpdateDialogContainer: {
    borderRadius: 0,
    width: '100%',
    alignSelf: 'center',
    overflow: 'hidden',
    justifyContent: 'flex-end',
    backgroundColor: colors.screenBackgroundColorHigh,
    height: '100%',
    paddingBottom: 40,
  },

  UpdateDialogContainerModal: {
    borderTopLeftRadius: 36,
    borderTopRightRadius: 36,
  },

  UpdateDialogTitle: {
    fontFamily: fonts.regular,
    fontSize: 18,
    padding: 16,
    paddingVertical: 20,
    color: colors.inverseBlackWhiteColor,
    backgroundColor: isDark ? colors.palette.black00 : colors.palette.blue2SK,
    textAlign: 'center',
  },

  VersionChangelogTitle: {
    fontFamily: fonts.medium,
    fontSize: 20,
    marginTop: 16,
    paddingHorizontal: 16,
    color: colors.inverseBlackWhiteColor,
    textAlign: 'left',
  },

  VersionChangelogSubTitle: {
    fontFamily: fonts.regular,
    fontSize: 14,
    marginTop: 6,
    marginBottom: 12,
    paddingHorizontal: 16,
    color: isDark ? colors.palette.greyCC : colors.palette.grey41,
    textAlign: 'left',
  } as TextStyle,

  UpdateDialogButtonContainer: {
    flexDirection: 'row',
    paddingHorizontal: 16,
  },

  UpdateDialogButton: {
    flex: 1,
  },

  UpdateDialogButtonNewLater: {
    borderRadius: 5,
    paddingVertical: 12,
    borderColor: isDark ? colors.palette.greyF2 : colors.palette.grey41,
    borderWidth: 1,
    marginRight: 10,
  } as ViewStyle,

  TextLater: {
    color: colors.inverseBlackWhiteColor,
    textAlign: 'center',
  },

  UpdateDialogButtonNew: {
    borderRadius: 5,
    paddingVertical: 12,
    backgroundColor: colors.palette.green04,
    borderColor: colors.palette.green04,
    borderWidth: 1,
  } as ViewStyle,

  UpdateDialogButtonNew2: {
    borderRadius: 5,
    paddingVertical: 12,
    backgroundColor: colors.palette.green04,
  } as ViewStyle,

  TextNoUpdate: {
    color: colors.inverseBlackWhiteColor,
    paddingVertical: 12,
    fontSize: 16,
    textAlign: 'center',
    fontFamily: fonts.regular,
  } as TextStyle,

  TextUpdate: {
    color: colors.palette.white,
    textAlign: 'center',
  },

  ChangelogContainer: {
    flex: 1,
    backgroundColor: colors.screenBackgroundColorHigh,
  } as ViewStyle,

  ChangeLogContainer: {
    marginHorizontal: 16,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: isDark ? colors.palette.grey2B : colors.palette.greyCC,
  } as ViewStyle,

  TextVersionContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between'
  } as ViewStyle,

  TextVersion: {
    fontFamily: fonts.medium,
    fontSize: 15,
    paddingVertical: 14,
    color: colors.inverseBlackWhiteColor,
  },

  TextVersionDate: {
    fontFamily: fonts.regular,
    fontSize: 13,
    paddingVertical: 14,
    color: isDark ? colors.palette.grey838383 : colors.palette.grey838383,
  },

  ChangeLogItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 2,
  },

  Bullet: {
    fontFamily: fonts.regular,
    fontSize: 8,
    marginEnd: 5,
    alignSelf: 'flex-start',
    marginTop: 3
  },

  TextChange: {
    flex: 1,
    fontFamily: fonts.regular,
    fontSize: 14,
    color: colors.inverseBlackWhiteColor,
    lineHeight: 20,
  },

  Center: {
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: isDark ? colors.palette.black00 : colors.palette.blue2SK,
    paddingVertical: 40,
  },
  ImageAvailable: {
    width: 200,
    height: 200,
  },
})
