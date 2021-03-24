import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@utils'

const scaleRatio = Device.windowWidth / 375

const FOOTER_CONTAINER_HEIGHT = Device.windowHeight / 2
const LOGO_SIZE = scaleRatio * 96

const deviceWidth = Device.windowWidth
const deviceHeight = Device.windowHeight

export const LOGO_TRANSLATE_Y = FOOTER_CONTAINER_HEIGHT / 2

export const styles = StyleSheet.create({

  Container: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: colors.palette.white,
    justifyContent: 'center',
    alignItems: 'center',
  } as ViewStyle,

  SplashContainer: {
    ...StyleSheet.absoluteFillObject,
    alignSelf: 'center',
    justifyContent: 'center',
    backgroundColor: colors.palette.black09,
  },

  StatusContainer: {
    ...StyleSheet.absoluteFillObject,
    alignSelf: 'center',
    justifyContent: 'center',

  },

  SplashImage: {
    // Image size is 375 x 812 - need to scale!
    // 375 - deviceWidth
    // 812 - ?height?
    width: deviceWidth,
    height: deviceWidth * 812 / 375,
  } as ImageStyle,

  StatusLabel: {
    color: colors.palette.white,
    fontSize: 16,
    textAlign: 'center',
    position: 'absolute',
    top: 275,
    left: 0,
    right: 0,
  },

  StatusIndicator: {
    position: 'absolute',
    top: 250,
    left: 0,
    right: 0,
  },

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
    bottom: 50,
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
  UpdateDialogContainer: {
    borderRadius: 6,
    width: '80%',
    alignSelf: 'center',
    overflow: 'hidden',
    backgroundColor: colors.palette.white,
    height: '100%'
  },
  UpdateDialogWarningTitle: {
    backgroundColor: colors.palette.red45,
  },
  UpdateDialogTitle: {
    fontFamily: fonts.regular,
    backgroundColor: colors.palette.blue67,
    fontSize: 14,
    paddingVertical: 14,
    color: colors.palette.white,
    textAlign: 'center',
  },

  ChangelogContainer: {
    paddingHorizontal: 10,
    paddingVertical: 10,
    flex: 1
  },

  ChangelogTitle: {
    fontFamily: fonts.regular,
    fontSize: 14,
    paddingVertical: 12,
    color: colors.palette.black,
  },

  UpdateDialogButtonContainer: {
    flexDirection: 'row',
  },

  UpdateDialogButton: {
    flex: 1,
  },

  TextLater: {
    color: colors.palette.black,
    paddingVertical: 12,
    textAlign: 'center',
    backgroundColor: colors.palette.greyF2,
  },

  TextUpdate: {
    color: colors.palette.white,
    paddingVertical: 12,
    textAlign: 'center',
    backgroundColor: colors.palette.blue67,
  },

  TextVersion: {
    fontFamily: fonts.regular,
    fontSize: 12,
    paddingVertical: 12,
    color: colors.palette.black40,
  },

  ChangeLogItem: {
    flexDirection: 'row',
    alignItems: 'center'
  },

  Bullet: {
    height: 4,
    width: 4,
    borderRadius: 2,
    backgroundColor: colors.palette.black5C,
    marginEnd: 5
  },

  TextChange: {
    fontFamily: fonts.regular,
    fontSize: 12,
    color: colors.palette.black40,
  },

  UpdateStatusContainer: {
    marginBottom: 50
  },

  UpdateStatus: {
    fontFamily: fonts.regular,
    fontSize: 14,
    color: colors.palette.grey70,
    textAlign: 'center',
    marginBottom: 20
  },

  DownloadProgress: {
    fontFamily: fonts.regular,
    fontSize: 14,
    color: colors.palette.grey70,
    textAlign: 'center',
    marginTop: 10
  },

  DownloadProgressContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
  },
  DownloadProgressReceived: {
    width: 60,
    textAlign: 'right'
  }
})
