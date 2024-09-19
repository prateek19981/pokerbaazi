import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'
import { Device } from '@utils'

export const makeStyles = (colors: any) => StyleSheet.create({
  Container: {
    backgroundColor: colors.screenBackgroundColorHigh,
    flex: 1
  } as ViewStyle,

  CardView: {
    marginHorizontal: 16,
    marginTop: 24
  } as ViewStyle,

  Heading: {
    color: colors.palette.grey373,
    fontFamily: fonts.medium
  },

  PickerView: {
    marginTop: 16,
    paddingHorizontal: 12,
    paddingVertical: 16,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: colors.palette.black10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  },

  CooldownPickerView: {
    opacity: 0.5
  },

  PickerStyle: {
    borderBottomWidth: 1,
    borderBottomColor: colors.palette.greyDB,
    color: colors.palette.black00
  } as TextStyle,

  AbsoluteCenter: {
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 2,
    position: 'absolute',
    left: 0,
    right: 0,
    top: 0,
    bottom: 0
  } as ViewStyle,

  Button: {
    backgroundColor: colors.palette.blue67,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    height: 48,
    marginTop: 24,
    marginBottom: 12
  } as ViewStyle,

  DisableButton: {
    backgroundColor: colors.palette.greyE9E
  } as ViewStyle,

  ButtonText: {
    fontFamily: fonts.medium,
    fontSize: 16,
    color: colors.palette.white
  } as TextStyle,

  FooterText: {
    fontFamily: fonts.regular,
    fontSize: 10,
    lineHeight: 16,
    color: colors.palette.grey8B,
    letterSpacing: 0.04
  } as TextStyle,

  TermsText: {
    fontFamily: fonts.semibold,
    color: colors.palette.blue67
  } as ViewStyle,

  ViewContainer: {
    borderBottomWidth: 1,
    borderBottomColor: colors.palette.greyBF,
    paddingVertical: 5,
    marginBottom: 1
  } as ViewStyle,

  InputAndroidPicker: {
    fontFamily: fonts.medium,
    fontSize: 14,
    color: colors.palette.grey646
  } as TextStyle,

  PlaceholderText: {
    fontFamily: fonts.regular,
    fontSize: 12,
    lineHeight: 17,
    color: colors.palette.darkGrey
  } as TextStyle,

  BottomBorder: {
    borderBottomWidth: 1,
    borderBottomColor: colors.palette.greyDB
  } as ViewStyle,

  PickerStyles: {
    width: Device.screenWidth * 0.8,
    maxHeight: Device.screenHeight * 0.6
  } as ViewStyle,

  KycMessageContainer: {
    borderRadius: 8,
    borderWidth: 1,
    borderColor: colors.palette.redD5,
    backgroundColor: colors.palette.redFFF,
    paddingHorizontal: 16,
    paddingTop: 10,
    marginTop: 16
  },

  TriangleContainer: {
    position: 'absolute',
    left: 35,
    top: -7,
    width: 14,
    height: 7
  },

  Triangle: {
    width: 14,
    height: 7,
    backgroundColor: colors.palette.transparent,
    borderStyle: 'solid',
    borderLeftWidth: 7,
    borderRightWidth: 7,
    borderBottomWidth: 7,
    borderRightColor: colors.palette.transparent,
    borderLeftColor: colors.palette.transparent,
    borderBottomColor: colors.palette.redD5
  },

  TriangleInside: {
    width: 14,
    height: 7,
    zIndex: 1,
    backgroundColor: colors.palette.transparent,
    borderStyle: 'solid',
    borderLeftWidth: 7,
    borderRightWidth: 7,
    borderBottomWidth: 7,
    borderRightColor: colors.palette.transparent,
    borderLeftColor: colors.palette.transparent,
    borderBottomColor: colors.palette.redFFF,
    marginTop: -5
  },

  Row: {
    flexDirection: 'row',
    alignItems: 'center'
  },

  ErrorContainer: {
    paddingBottom: 10,
    flexDirection: 'row',
    justifyContent: 'space-between'
  },
  Flex: {
    flex: 1
  },

  ErrorHeading: {
    color: colors.palette.black212,
    fontSize: 12,
    fontFamily: fonts.medium
  },

  ErrorActionText: {
    color: colors.palette.blueF7,
    fontSize: 12,
    fontFamily: fonts.bold,
    marginRight: 4,
    textAlign: 'center',
    marginLeft: 4
  },

  RightIcon: {
    transform: [{ rotate: '90deg' }]
  },

  CooldownRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
    paddingHorizontal: 16,
    backgroundColor: colors.palette.yellowF27,
    borderRadius: 8,
    marginTop: 16
  },

  CooldownIcon: {
    height: 16,
    width: 16
  },

  CooldownText: {
    color: colors.palette.grey646,
    fontSize: 12,
    fontFamily: fonts.medium
  },

  TimerView: {
    flex: 1,
    alignItems: 'flex-end'
  },

  PaddingZero: {
    paddingHorizontal: 0,
    paddingVertical: 0
  }
})
