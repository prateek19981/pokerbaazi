import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@utils'

export const styles = StyleSheet.create({
  Container: {
    flex: 1,
    justifyContent: 'center'
  },
  BackgroundImageContainer: {
    width: '100%',
    height: '100%',
    flex: 1,
  } as ImageStyle,

  LoginButtonWrapperContainer: {
    marginTop: 18,
  } as ViewStyle,
  NextButtonContainer: {
    borderRadius: 5,
    height: 50,
    backgroundColor: colors.palette.blue04,
    justifyContent: 'center',
    alignItems: 'center',
  } as ViewStyle,

  NextButtonContainerDisabled: {
    borderRadius: 4,
    height: 48,
    justifyContent: 'center',
    alignItems: 'center',
    opacity: 0.7
  } as ViewStyle,

  NextText: {
    color: colors.palette.white,
    fontSize: 16,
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
    bottom: 5,
    left: 5,
    right: 5,
    top: 5,
  },
  NotMemberText: {
    fontSize: 10,
    marginRight: 18,
    color: colors.palette.grey909
  } as TextStyle,

  RegisterText: {
    fontWeight: '600',
    fontSize: 10,
    color: colors.palette.whiteEA,
    marginRight: 18,
    textAlign: 'right',
  } as TextStyle,

  ContactTextContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    // width: 124,
    alignSelf: 'center',
    position: 'absolute',
    bottom: 30
  } as ViewStyle,

  ContactTextOne: {
    fontSize: 12,
    color: colors.palette.grey90,
  } as TextStyle,

  ContactTextTwo: {
    paddingLeft: 2,
    fontSize: 12,
    color: colors.palette.white,
    fontFamily: fonts.semibold
  } as TextStyle,
  Absolute: {
    position: 'absolute',
    top: 0,
    left: 0,
    bottom: 0,
    right: 0,
  },
  Transparent: {
    backgroundColor: 'white'
  },

  BgImageContainer: {
    alignItems: 'center',
    position: 'absolute',
    top: 40,
    left: 0,
    right: 0
  },

  BgImage: {
    width: 175,
    height: 255
  },

  ScrollContainer: { flexGrow: 1 },
  LoginContainer: {
    borderWidth: 1.5,
    minHeight: 352,
    marginHorizontal: 16,
    borderRadius: 16,
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    borderColor: 'rgba(255, 255, 255, 0.4)',
    paddingHorizontal: 16,
    paddingVertical: 10,
    zIndex: 90,
  },

  TitleLogo: {
    height: 65,
    width: 312,
  },
  InputContainer: {
    marginTop: 30,
    height: 44,
    backgroundColor: colors.palette.white,
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 4
  },

  CountryCode: {
    fontSize: 14,
    lineHeight: 16,
    height: 17,
    paddingLeft: 8,
  },
  NumberInput: {
    marginLeft: 8,
    fontSize: 14,
    lineHeight: 16,
    height: 17,
    paddingRight: 8,
    width: '90%'
  },
  DescriptiveText: {
    textAlign: 'left',
    marginTop: 5,
    color: colors.palette.greyA6A,
    fontSize: 12,
  },
  DividerContainer: {
    flexDirection: 'row',
    marginTop: 36.5,
    marginBottom: 27.5,
    alignItems: 'center'
  },
  DividerLine: {
    width: '100%',
    borderColor: colors.palette.grey90,
    height: 0,
    borderWidth: 1,
    flex: 0.4
  },
  DividerText: { textAlign: 'center', fontSize: 12, color: colors.palette.grey90 },
  FooterContainer: {
    marginTop: 24,
    marginBottom: 14,
    alignItems: 'center',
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
  OrTextContainer: {
    flex: 0.2,
  },
  CancelIcon: {
    height: 16,
    width: 16,
    marginLeft: 2,
    marginTop: 5,
  },
  InviteCodeContainer: {
    flexDirection: 'row',
    alignItems: 'center'
  },
  ReceiveOTPContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between'
  }
})
