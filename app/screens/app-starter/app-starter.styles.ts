import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@utils'

const scaleRatio = Device.windowWidth / 375

const FOOTER_CONTAINER_HEIGHT = Device.windowHeight / 2
const LOGO_SIZE = scaleRatio * 96

const deviceWidth = Device.windowWidth

export const LOGO_TRANSLATE_Y = FOOTER_CONTAINER_HEIGHT / 2
const isSplashDark = true
export const STARTER_COLOR = isSplashDark ? colors.palette.white : colors.palette.black00

export const styles = StyleSheet.create({

  Container: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: colors.palette.white,
    justifyContent: 'center',
    alignItems: 'center',
  } as ViewStyle,

  Center: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  ImageAvailable: {
    width: 230,
    height: 230,
  },

  SplashContainer: {
    ...StyleSheet.absoluteFillObject,
    alignSelf: 'center',
    justifyContent: 'center',
    backgroundColor: colors.palette.black09,
  },

  StatusContainer: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'flex-end',
    marginBottom: 36,
    alignItems: 'center',
  },

  StatusContainerView: {
    backgroundColor: colors.palette.black60,
    padding: 20,
    borderRadius: 12,
    minWidth: 150,
    minHeight: 100,
    justifyContent: 'center',
    alignItems: 'center',
    alignContent: 'center',
  } as ViewStyle,

  StatusLabel: {
    color: STARTER_COLOR,
    fontSize: 16,
    textAlign: 'center',
  },

  StatusIndicator: {
  },

  SplashImage: {
    // Image size is 375 x 812 - need to scale!
    // 510 - deviceWidth
    // 1133 - ?height?
    width: deviceWidth,
    height: deviceWidth * 1133 / 510,
  } as ImageStyle,

  LogoTextContainer: {
    height: 36,
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: FOOTER_CONTAINER_HEIGHT + LOGO_TRANSLATE_Y - LOGO_SIZE,
    flexDirection: 'row',
    justifyContent: 'center',
  } as ViewStyle,

  LogoText: {
    color: colors.palette.black,
    fontFamily: fonts.medium,
    fontSize: 24,
    lineHeight: 32,
  } as TextStyle,

  LogoTextSuper: {
    color: colors.palette.black,
    fontFamily: fonts.medium,
    fontSize: 8,
  } as TextStyle,

  FooterContainer: {
    alignItems: 'center',
    justifyContent: 'flex-end',
    height: FOOTER_CONTAINER_HEIGHT,
    overflow: 'hidden',
  } as ViewStyle,

  FooterImage: {
    position: 'absolute',
    bottom: 0,
    resizeMode: 'contain',
    width: Device.windowWidth,
    height: 428 * (Device.windowWidth / 375),
  } as ImageStyle,

  ProgressBarContainer: {
    position: 'absolute',
    bottom: 10,
    width: Device.windowWidth,
    alignItems: 'center',
    justifyContent: 'center',
  } as TextStyle,

  Confirm: {
    zIndex: 2,
    position: 'absolute',
    paddingTop: 50,
    height: Device.windowHeight,
    width: Device.windowWidth,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
  } as ViewStyle,

  Button: {
    backgroundColor: colors.palette.cyan01,
    marginRight: 5,
    marginLeft: 5,
  } as ViewStyle,

  Video: {
    position: 'absolute',
    width: Device.windowHeight * (1124 / 2436),
    height: Device.windowHeight
  },

  UpdateDialogWarningContainer: {
    height: '60%'
  },

  SwipeContentStyle: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  AnimatedContainerStyle: {
    flex: 0.7,
  },
  UpdateDialogContainer: {
    borderBottomLeftRadius: 0,
    borderBottomRightRadius: 0,
    borderTopLeftRadius: 36,
    borderTopRightRadius: 36,
    width: '100%',
    alignSelf: 'center',
    overflow: 'hidden',
    justifyContent: 'flex-end',
    backgroundColor: colors.palette.white,
    height: '100%',
    paddingBottom: 40,
    paddingHorizontal: 20,
  },

  MaintenanceDialogContainer: {
    borderBottomLeftRadius: 0,
    borderBottomRightRadius: 0,
    borderTopLeftRadius: 36,
    borderTopRightRadius: 36,
    width: '100%',
    alignSelf: 'center',
    overflow: 'hidden',
    justifyContent: 'flex-start',
    backgroundColor: colors.palette.white,
    height: '100%',
    paddingTop: 0,
  } as ViewStyle,

  MaintenanceDialogTitle: {
    fontFamily: fonts.regular,
    backgroundColor: colors.palette.blue04,
    fontSize: 18,
    paddingVertical: 12,
    color: colors.palette.white,
    textAlign: 'center',
  } as TextStyle,

  MaintenanceDialogDescription: {
    fontFamily: fonts.regular,
    fontSize: 16,
    lineHeight: 20,
    marginHorizontal: 20,
    color: colors.palette.black40,
    textAlign: 'center',
  } as TextStyle,

  MaintenanceImageContainer: {
    paddingVertical: 20,
    justifyContent: 'center',
    alignItems: 'center',
  } as ViewStyle,

  MaintenanceImage: {
    width: 280,
    height: 280,
  } as ImageStyle,

  RetryMaintenanceButtonText: {
    borderRadius: 5,
    color: colors.palette.blue04,
    alignSelf: 'center',
    marginVertical: 20,
    paddingVertical: 8,
    paddingHorizontal: 20,
    textAlign: 'center',
    backgroundColor: colors.palette.transparent,
    borderWidth: 1,
    borderColor: colors.palette.blue04,
  } as TextStyle,

  FailedTitle: {
    fontFamily: fonts.regular,
    fontSize: 14,
    paddingVertical: 12,
    color: STARTER_COLOR,
  },

  UpdateDialogTitle: {
    fontFamily: fonts.regular,
    backgroundColor: colors.palette.white,
    fontSize: 16,
    padding: 16,
    color: colors.palette.black,
    textAlign: 'center',
  },

  FailedDialogContainer: {
    position: 'absolute',
    bottom: 10,
    width: '100%',
    padding: 10,
    justifyContent: "center",
    alignItems: "center"
  },

  ErrorLogsButton: {
    marginBottom: 20,
  } as ViewStyle,

  FailedDialogButtonText: {
    borderRadius: 5,
    color: STARTER_COLOR,
    paddingVertical: 5,
    paddingHorizontal: 15,
    textAlign: 'center',
    backgroundColor: colors.palette.transparent,
    marginRight: 10,
    borderWidth: 1,
    borderColor: STARTER_COLOR,
  },

  ChangelogContainer: {
    padding: 10,
    flex: 1,
  },

  ChangelogTitle: {
    fontFamily: fonts.regular,
    fontSize: 14,
    paddingVertical: 12,
    color: colors.palette.black,
  },

  UpdateDialogButtonContainer: {
    flexDirection: 'row',
    paddingHorizontal: 16,
  },

  UpdateDialogButton: {
    flex: 1,
  },

  TextLater: {
    borderRadius: 5,
    color: colors.palette.black,
    paddingVertical: 12,
    textAlign: 'center',
    backgroundColor: colors.palette.greyF2,
    marginRight: 10,
  },

  TextUpdate: {
    borderRadius: 5,
    color: colors.palette.white,
    paddingVertical: 12,
    textAlign: 'center',
    backgroundColor: colors.palette.blue67,
  },

  TextVersion: {
    fontFamily: fonts.regular,
    fontSize: 14,
    paddingVertical: 14,
    color: colors.palette.black40,
  },

  ChangeLogItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 2
  },

  Bullet: {
    height: 4,
    width: 4,
    borderRadius: 2,
    backgroundColor: colors.palette.black5C,
    marginEnd: 5,
    alignSelf: 'flex-start',
    marginTop: 10
  },

  TextChange: {
    flex: 1,
    fontFamily: fonts.regular,
    fontSize: 12,
    color: colors.palette.black40,
    lineHeight: 20,
  },

  UpdateStatusContainer: {
    marginBottom: 50
  },

  UpdateStatus: {
    fontFamily: fonts.regular,
    fontSize: 14,
    color: STARTER_COLOR,
    textAlign: 'center',
  },

  UpdateStatusProgress: {
    fontFamily: fonts.regular,
    fontSize: 14,
    color: STARTER_COLOR,
    textAlign: 'center',
    width: 50,
  },

  DownloadProgress: {
    fontFamily: fonts.regular,
    fontSize: 14,
    color: STARTER_COLOR,
    textAlign: 'center',
    marginTop: 10
  },

  DownloadProgressContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: 10,
  },

  DownloadProgressReceived: {
    width: 60,
    textAlign: 'right'
  },
  ContainerProgress: {
    borderRadius: 7,
    borderWidth: 1,
    borderColor: STARTER_COLOR,
    backgroundColor: colors.palette.transparent,
    marginBottom: 20
  },
  Progress: {
    borderRadius: 7,
    backgroundColor: STARTER_COLOR,
  }
})
