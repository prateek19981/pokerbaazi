import { ImageStyle, Insets, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@utils'

export const PADDING_TOP = 10
export const PADDING_BOTTOM = Device.isIOS ? (Device.insetBottom || 14) : (Device.insetBottom || 14)
export const PADDING_HORIZONTAL = 20
export const BORDER_RADIUS = 12
export const BUTTON_HEIGHT = 54
export const BUTTON_WIDTH = Math.min(Device.screenWidth, 450) - (PADDING_HORIZONTAL * 2)
export const CC_WIDTH = 50
export const SPACING = 20

const LOGO_WIDTH = 200
const LOGO_HEIGHT = LOGO_WIDTH / (863 / 240)

export const styles = StyleSheet.create({
  BackgroundImageContainer: {
    width: '100%',
    height: '100%',
    backgroundColor: colors.palette.blue04,
  } as ViewStyle,

  LoginContainer: {
    backgroundColor: colors.cardViewBackgroundColor,
    paddingTop: PADDING_TOP,
    paddingBottom: PADDING_BOTTOM,
    zIndex: 90,
    alignItems: 'center',
    justifyContent: 'space-between',
  } as ViewStyle,

  Container: {
    flex: 1,
  } as ViewStyle,

  KeyboardContainer: {
    flex: 1,
  } as ViewStyle,

  ScreenHeader: {
    position: 'absolute',
    top: 0,
    left: 0,
    zIndex: 9999,
    backgroundColor: colors.palette.transparent,
  } as ViewStyle,

  StartButtonContainer: {
    marginTop: SPACING,
    borderRadius: BORDER_RADIUS,
    height: BUTTON_HEIGHT,
    width: BUTTON_WIDTH,
    backgroundColor: colors.palette.green04,
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
  } as ViewStyle,

  NextText: {
    color: colors.palette.white,
    fontSize: 16,
    fontFamily: fonts.medium,
  } as TextStyle,

  SubmitIcon: { width: 16, height: 16, marginRight: 10 },
  DisabledTitleStyle: { color: colors.palette.white },
  LoginWithPhoneNumber: {
    alignSelf: 'center',
    marginTop: 27,
  } as ViewStyle,

  LoginText: {
    color: colors.palette.blue01,
    fontSize: 14,
    lineHeight: 16.8,
    fontFamily: fonts.medium
  } as TextStyle,

  RegisterBtnHitSlop: {
    bottom: 15,
    top: 15,
  },

  NotMemberText: {
    color: colors.palette.grey646,
    fontFamily: fonts.medium,
    fontSize: 12,
  } as TextStyle,

  RegisterText: {
    color: colors.palette.blue04,
    fontFamily: fonts.semibold,
  } as TextStyle,

  BottomActionContainer: {
    marginTop: SPACING,
    width: BUTTON_WIDTH,
    flexDirection: 'row',
    justifyContent: 'space-between',
  } as ViewStyle,

  LeftActionContainer: {
    flexDirection: 'column',
    justifyContent: 'space-between',
    alignSelf: 'center',
  } as ViewStyle,

  RightActionContainer: {
    flexDirection: 'column',
    justifyContent: 'space-between',
    alignSelf: 'center',
  } as ViewStyle,

  ContactTextOne: {
    fontSize: 12,
    color: colors.palette.blue04,
    fontFamily: fonts.medium,
  } as TextStyle,

  ContactTextTwo: {
    fontSize: 15,
    color: colors.palette.blue04,
    fontFamily: fonts.semibold,
  } as TextStyle,

  LeftAlign: {
    textAlign: 'left',
  } as TextStyle,

  RightAlign: {
    textAlign: 'right',
  } as TextStyle,

  Absolute: {
    position: 'absolute',
    top: 0,
    left: 0,
    bottom: 0,
    right: 0,
  },
  Transparent: {
    backgroundColor: colors.palette.white
  },

  BgImageContainer: {
    flex: 1,
    justifyContent: 'flex-end',
    alignItems: 'center',
  } as ViewStyle,

  BgImage: {
    width: 175,
    height: 255,
  },

  ActivityIndicator: {
    marginBottom: 40,
  } as ViewStyle,

  BrandLogoContainer: {
    height: '100%',
    width: '100%',
    alignItems: 'center',
    justifyContent: 'flex-end',
  } as ViewStyle,

  BrandLogoContainerMB: {
    marginBottom: 50
  } as ViewStyle,

  BrandLogoContainerMB0: {
    marginBottom: 0
  } as ViewStyle,

  TitleImage: {
    height: '85%',
    width: '100%',
  },

  TitleLogoContainer: {
    position: 'absolute',
    height: '100%',
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  } as ViewStyle,

  TitleLogo: {
    height: LOGO_HEIGHT,
    width: LOGO_WIDTH,
  },

  MainLogo: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle,

  LogoImage: {
    width: 54,
    height: 54,
    marginRight: 10,
  } as ImageStyle,

  SubLogoText: {
    color: colors.palette.white,
    fontFamily: fonts.medium,
    fontSize: 20,
    marginTop: 10,
  } as TextStyle,

  CountryCodeContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    height: BUTTON_HEIGHT,
    width: CC_WIDTH,
    borderTopLeftRadius: BORDER_RADIUS,
    borderBottomLeftRadius: BORDER_RADIUS,
    backgroundColor: colors.palette.greyE6,
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle,

  CountryCode: {
    fontSize: 18,
    fontFamily: fonts.medium,
    color: colors.palette.blue04,
  } as TextStyle,

  NumberInputContainer: {
    width: BUTTON_WIDTH,
    marginTop: 6,
  } as ViewStyle,

  NumberInput: {
    paddingLeft: CC_WIDTH + 10,
    borderRadius: BORDER_RADIUS,
    height: BUTTON_HEIGHT,
    fontSize: 18,
    fontFamily: fonts.medium,
    color: colors.palette.blue04,
    backgroundColor: colors.palette.greyFA,
    borderWidth: 1,
    borderColor: colors.palette.greyE6,
  } as TextStyle,

  FooterContainer: {
    marginTop: SPACING,
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'center',
  },

  InviteCodeContainer: {
    alignItems: 'flex-end',
    justifyContent: 'center',
    width: BUTTON_WIDTH,
    height: 20,
  } as ViewStyle,

  InviteCodePressable: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  } as ViewStyle,

  InviteCodeHitSlop: {
    top: 5,
    left: 10,
    right: 10,
    bottom: 10
  } as Insets,

  InviteCodeText: {
    color: colors.palette.grey646,
    fontSize: 14,
    marginRight: 4,
    fontFamily: fonts.medium
  } as TextStyle,

  CancelIcon: {
    height: 16,
    width: 16,
  },

  ReceiveOTPContainer: {
    flexDirection: 'row',
    marginTop: 4,
    width: BUTTON_WIDTH,
    height: 20,
    justifyContent: 'space-between',
    alignItems: 'center',
  } as ViewStyle,

  HelperText: {
    fontFamily: fonts.medium,
    fontSize: 12,
  } as TextStyle,

  DescriptiveText: {
    textAlign: 'left',
    color: colors.palette.grey646,
  } as TextStyle,

  ErrorText: {
    textAlign: 'right',
    color: colors.palette.red4E,
  } as TextStyle,
})
