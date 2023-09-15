import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'

const BORDER_RADIUS = 6
const BUTTON_HEIGHT = 48

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  ScreenHeaderContainer: {
    backgroundColor: colors.palette.black00
  } as ViewStyle,

  CardWrapper: {
    borderRadius: 6,
    marginTop: 13,
    paddingVertical: 10,
  } as ViewStyle,

  KeyboardAvoidingViewStyle: {
    flex: 1,
  } as ViewStyle,

  LoginHeaderStyle: {
    zIndex: 1000,
  } as ViewStyle,

  NextButtonContainer: {
    borderRadius: 5,
    height: 50,
    backgroundColor: colors.palette.green04,
    justifyContent: 'center',
    alignItems: 'center',
  } as ViewStyle,

  NextButtonContainerDisabled: {
    borderRadius: 5,
    height: 50,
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
    color: colors.palette.greyA6A,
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
    color: colors.palette.whiteEA,
    marginRight: 18,
    lineHeight: 20,
    textAlign: 'right',
  } as TextStyle,

  ScrollViewContentStyle: {
    flexGrow: 1,
  } as ViewStyle,

  KeyboardView: {
    flex: 1,
    marginHorizontal: 20,
  },

  LoginButtonWrapperContainer: {
    marginBottom: 22,
    marginTop: 30,
  } as ViewStyle,

  Container: {
    flex: 1,
    backgroundColor: colors.screenBackgroundColorGuest,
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

  EmailDescriptive: {
    color: colors.palette.greyA6A,
    fontSize: 12,
    marginTop: 8,
    marginLeft: 4,
  },

  InputWrapper: {
    marginTop: 20,
    height: BUTTON_HEIGHT,
    backgroundColor: colors.palette.black75,
    borderRadius: BORDER_RADIUS,
    justifyContent: 'center',
  } as ViewStyle,

  DisabledTitleStyle: { color: colors.palette.white },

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
    marginLeft: 10,
    paddingRight: 8,
  },
})
