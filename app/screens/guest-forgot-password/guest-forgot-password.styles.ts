import { StyleSheet, TextStyle, ViewStyle } from 'react-native'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({

  CardWrapper: {
    backgroundColor: colors.cardViewBackgroundColor,
    borderRadius: 6,
    marginTop: 13,
    marginHorizontal: 20,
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
    backgroundColor: colors.palette.blue04,
    justifyContent: 'center',
    alignItems: 'center',
  } as ViewStyle,

  NextButtonContainerDisabled: {
    borderRadius: 5,
    height: 50,
    backgroundColor: isDark ? colors.palette.black27 : colors.palette.greyEB,
    justifyContent: 'center',
    alignItems: 'center',
  } as ViewStyle,

  NextText: {
    color: colors.palette.white,
    fontSize: 16,
  } as TextStyle,

  NotMemberText: {
    fontSize: 13,
    color: colors.palette.grey57,
    marginRight: 18,
  } as TextStyle,

  RegisterContainer: {
    flex: 1,
    alignItems: 'flex-end',
    flexDirection: 'column-reverse',
    paddingBottom: 14,
  } as ViewStyle,

  RegisterText: {
    fontWeight: '600',
    fontSize: 14,
    color: colors.palette.black27,
    marginRight: 18,
    lineHeight: 20,
    textAlign: 'right',
  } as TextStyle,

  ScrollViewContentStyle: {
    flexGrow: 1,
  } as ViewStyle,

  KeyboardView: {
    flex: 1
  },

  LoginButtonWrapperContainer: {
    marginBottom: 22,
    marginTop: 30,
    paddingHorizontal: 10,
  } as ViewStyle,

  Container: {
    backgroundColor: colors.screenBackgroundColorLow,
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
})
