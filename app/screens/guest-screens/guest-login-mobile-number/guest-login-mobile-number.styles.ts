import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@utils'

const PADDING_TOP = 10
const PADDING_BOTTOM = Device.isIOS ? (Device.insetBottom || 14) : (Device.insetBottom || 14)
const BORDER_RADIUS = 12
const BUTTON_HEIGHT = 54

const LOGO_WIDTH = 200
const LOGO_HEIGHT = LOGO_WIDTH / (863 / 240)

export const styles = StyleSheet.create({
  BackgroundImageContainer: {
    width: '100%',
    height: '100%',
    backgroundColor: colors.palette.blue04,
  } as ViewStyle,

  LoginContainer: {
    minHeight: Device.isIOS ? 200 : 200,
    borderTopRightRadius: 40,
    borderTopLeftRadius: 40,
    borderTopWidth: 1,
    borderLeftWidth: 1,
    borderRightWidth: 1,
    borderColor: colors.palette.blue48,
    backgroundColor: colors.modalBackgroundColor,
    paddingHorizontal: 30,
    paddingTop: PADDING_TOP,
    paddingBottom: PADDING_BOTTOM,
    zIndex: 90,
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
    marginTop: 18,
    borderRadius: BORDER_RADIUS,
    height: BUTTON_HEIGHT,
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
    fontSize: 10,
    color: colors.palette.greyA6A,
    fontFamily: fonts.regular,
  } as TextStyle,

  RegisterText: {
    fontSize: 10,
    color: colors.palette.whiteEA,
    textAlign: 'right',
    fontFamily: fonts.medium,
  } as TextStyle,

  BottomActionContainer: {
    width: '100%',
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
    color: colors.palette.white,
    fontFamily: fonts.regular,
  } as TextStyle,

  ContactTextTwo: {
    fontSize: 15,
    color: colors.palette.white,
    fontFamily: fonts.medium,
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
    marginTop: -150,
  } as ViewStyle,

  BrandLogoContainer: {
    height: '100%',
    width: '100%',
    alignItems: 'center',
    justifyContent: 'flex-end',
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

  InputContainer: {
    marginTop: 20,
    height: BUTTON_HEIGHT,
    backgroundColor: colors.palette.black50,
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: BORDER_RADIUS,
    justifyContent: 'center',
  },

  InputCommonText: {
    height: BUTTON_HEIGHT,
    fontSize: 18,
    fontFamily: fonts.regular,
    color: colors.palette.white,
  } as TextStyle,

  CountryCodeContainer: {
    height: BUTTON_HEIGHT,
    backgroundColor: colors.palette.black15,
    marginLeft: 22,
    paddingHorizontal: 10,
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle,

  CountryCode: {
    fontSize: 18,
    fontFamily: fonts.regular,
    color: colors.palette.white,
  } as TextStyle,

  NumberInput: {
    marginLeft: 10,
    paddingRight: 8,
    width: '90%',
  }as TextStyle,

  DescriptiveText: {
    textAlign: 'left',
    marginTop: 8,
    marginLeft: 4,
    color: colors.palette.greyA6A,
    fontSize: 12,
  } as TextStyle,

  ErrorText: {
    textAlign: 'right',
    marginTop: 8,
    color: colors.palette.red4E,
    fontSize: 12,
  } as TextStyle,

  InviteCodeText: {
    textAlign: 'left',
    marginTop: 8,
    marginLeft: 4,
    color: colors.palette.greyA6A,
    fontSize: 10
  } as TextStyle,

  FooterContainer: {
    marginTop: 24,
    marginBottom: 14,
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'center',
  },
  CheckImage: {
    height: 12,
    width: 12,
  },
  InviteTitle: {
    fontSize: 12,
    color: colors.palette.white,
    marginLeft: 6
  },
  CancelIcon: {
    height: 16,
    width: 16,
    marginLeft: 2,
    marginTop: 7,
  },
  InviteCodeContainer: {
    flexDirection: 'row',
    alignItems: 'center'
  },
  InviteCodeHitSlop: {
    top: 5,
    left: 10,
    right: 10,
    bottom: 10
  },
  ReceiveOTPContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between'
  }
})
