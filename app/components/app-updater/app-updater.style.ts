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
    borderBottomLeftRadius: 0,
    borderBottomRightRadius: 0,
    borderTopLeftRadius: 36,
    borderTopRightRadius: 36,
    width: '100%',
    alignSelf: 'center',
    overflow: 'hidden',
    justifyContent: 'flex-end',
    backgroundColor: colors.screenBackgroundColorHigh,
    height: '100%',
    paddingBottom: 40,
    paddingHorizontal: 20,
  },
  UpdateDialogTitle: {
    fontFamily: fonts.regular,
    fontSize: 16,
    padding: 16,
    color: colors.inverseBlackWhiteColor,
    textAlign: 'center',
  },

  VersionChangelogTitle: {
    fontFamily: fonts.medium,
    fontSize: 16,
    padding: 16,
    paddingLeft: 0,
    color: colors.inverseBlackWhiteColor,
    textAlign: 'left',
  },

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
    padding: 10,
    flex: 1,
    width: Device.screenWidth - 32,
  } as ViewStyle,

  TextVersion: {
    fontFamily: fonts.medium,
    fontSize: 14,
    paddingVertical: 14,
    color: colors.inverseBlackWhiteColor,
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
  },
  ImageAvailable: {
    width: 180,
    height: 180,
  },
})
