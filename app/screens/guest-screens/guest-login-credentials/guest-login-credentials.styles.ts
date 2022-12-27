import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'

const BORDER_RADIUS = 12
const BUTTON_HEIGHT = 54

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({

  ScreenHeaderContainer: {
    backgroundColor: colors.palette.black00
  } as ViewStyle,

  CardWrapper: {
    backgroundColor: colors.cardViewBackgroundColor,
    borderRadius: 6,
    marginTop: 13,
    marginHorizontal: 20,
    paddingVertical: 10,
  } as ViewStyle,

  OptionDivider: {
    color: colors.palette.grey71,
    fontSize: 12,
    textAlign: 'center',
  } as TextStyle,

  ContactTextContainer: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    marginTop: 25,
    marginBottom: 20,
    marginHorizontal: 16,
    alignItems: 'center',
  } as ViewStyle,

  LoginWithPhoneNumber: {
    alignSelf: 'center',
    paddingHorizontal: 20,
    marginTop: 36,
  } as ViewStyle,

  LoginText: {
    color: colors.palette.blue01,
    fontSize: 14,
    fontFamily: fonts.medium
  } as TextStyle,

  ContactTextOne: {
    fontSize: 12,
    color: isDark ? colors.palette.whiteEA : colors.palette.greyA6A,
  } as TextStyle,

  ContactTextTwo: {
    paddingLeft: 2,
    fontSize: 12,
    color: colors.palette.blue01,
    marginLeft: 1
  } as TextStyle,

  FacebookButtonContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  } as ViewStyle,

  FacebookCardViewContainer: {
    flex: 1,
    marginLeft: 10,
    marginRight: 15,
    height: 35,
    borderColor: colors.palette.greyE2,
    borderWidth: 0.5,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 4,
  } as ViewStyle,

  FacebookLoginButton: {
    flex: 1,
    marginLeft: 10,
    marginRight: 15,
    flexDirection: 'row',
    height: 35,
    borderColor: colors.palette.greyE2,
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 4,
    backgroundColor: colors.palette.white,
  } as ViewStyle,

  GoogleCardViewContainer: {
    flex: 1,
    height: 35,
    borderColor: colors.palette.greyE2,
    borderWidth: 0.5,
    justifyContent: 'center',
    marginRight: 10,
    borderRadius: 4,
  },

  GoogleSignInButton: {
    flex: 1,
    flexDirection: 'row',
    height: 35,
    borderColor: colors.palette.greyE2,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
    borderRadius: 4,
    backgroundColor: colors.palette.transparent,
  } as ViewStyle,

  GoogleText: {
    fontSize: 12,
    color: colors.palette.black,
    marginHorizontal: 7,
  } as TextStyle,

  KeyboardAvoidingViewStyle: {
    flex: 1,
  } as ViewStyle,

  LoginButtonAndFieldWrapper: {
    marginHorizontal: 10,
  } as ViewStyle,

  LoginButtonWrapper: {
    marginTop: 12,
    marginBottom: 22,
  } as ViewStyle,

  LoginHeaderStyle: {
    zIndex: 1000,
  } as ViewStyle,

  NextButtonContainer: {
    borderRadius: BORDER_RADIUS,
    height: BUTTON_HEIGHT,
    backgroundColor: colors.palette.green04,
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
  } as ViewStyle,

  NextButtonContainerDisabled: {
    borderRadius: BORDER_RADIUS,
    height: BUTTON_HEIGHT,
    justifyContent: 'center',
    alignItems: 'center',
    opacity: 0.7,
    backgroundColor: colors.palette.grey71,
  } as ViewStyle,

  NextText: {
    color: colors.palette.white,
    fontFamily: fonts.regular,
    fontSize: 16,
  } as TextStyle,

  NotMemberText: {
    fontSize: 13,
    color: isDark ? colors.palette.whiteEA : colors.palette.greyA6A,
    marginRight: 18,
  } as TextStyle,

  RegisterContainer: {
    flex: 1,
    alignItems: 'center',
    flexDirection: 'column-reverse',
    paddingBottom: 30,
  } as ViewStyle,

  RegisterText: {
    fontWeight: '600',
    fontSize: 14,
    color: isDark ? colors.palette.whiteEA : colors.palette.whiteEA,
    marginRight: 18,
    lineHeight: 20,
    textAlign: 'right',
  } as TextStyle,

  ScrollViewContentStyle: {
    flexGrow: 1,
  } as ViewStyle,

  UsernameTextInput: {
    borderBottomWidth: 1,
    borderBottomColor: colors.palette.greyDB,
    height: 35,
  } as TextStyle,

  KeyboardView: {
    flex: 1,
    paddingHorizontal: 20,
  },

  LoginButtonWrapperContainer: {
    marginTop: 12,
  } as ViewStyle,

  MarginH10: {
    marginHorizontal: 10,
  } as ViewStyle,

  MarginT13: {
    marginTop: 13,
  } as ViewStyle,

  Container: {
    backgroundColor: colors.screenBackgroundColorGuest,
    flex: 1,
  } as ViewStyle,

  RegisterBtnHitSlop: {
    bottom: 5,
    left: 5,
    right: 5,
    top: 5,
  },

  ScrollContainer: {
    flexGrow: 1,
  },

  ErrorText: {
    marginTop: 16,
    fontSize: 10,
    color: colors.palette.redFF,
    height: 44
  } as TextStyle,

  TextInput: {
    backgroundColor: colors.palette.transparent,
    fontSize: 14,
    color: colors.palette.darkGrey,
    marginBottom: -10,
  },

  EmailWrapper: {
    height: BUTTON_HEIGHT,
    backgroundColor: colors.palette.black75,
    borderRadius: BORDER_RADIUS,
    justifyContent: 'center',
    marginTop: 34
  },

  PasswordWrapper: {
    marginTop: 20,
    height: BUTTON_HEIGHT,
    backgroundColor: colors.palette.black75,
    borderRadius: BORDER_RADIUS,
    justifyContent: 'center',
  },

  SubmitIcon: {
    width: 16,
    height: 16,
    marginRight: 10
  },

  DisabledTitleStyle: {
    color: colors.palette.white
  },

  StartButtonContainer: {
    borderRadius: BORDER_RADIUS,
    height: BUTTON_HEIGHT,
    backgroundColor: colors.palette.green2E,
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
  } as ViewStyle,

  InputStyle: {
    height: BUTTON_HEIGHT,
    fontSize: 16,
    fontFamily: fonts.regular,
    color: colors.palette.white,
    paddingRight: 8,
  },
})
