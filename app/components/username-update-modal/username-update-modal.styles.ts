import { TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'

export const makeStyles = (colors, isDark) => ({
  NextButtonContainer: {
    borderRadius: 5,
    height: 42,
    backgroundColor: colors.palette.blue04,
    justifyContent: 'center',
    alignItems: 'center',
  } as ViewStyle,

  NextButtonContainerDisabled: {
    borderRadius: 5,
    height: 42,
    justifyContent: 'center',
    alignItems: 'center',
    opacity: 0.4,
    backgroundColor: colors.palette.blue04
  } as ViewStyle,

  NextText: {
    color: colors.palette.white,
    fontSize: 16,
  } as TextStyle,

  CancelButton: {
    borderColor: colors.palette.grey646,
    backgroundColor: colors.palette.white,
    borderWidth: 1
  } as ViewStyle,

  CancelButtonText: {
    color: colors.palette.grey646,
  } as TextStyle,

  DisabledTitleStyle: {
    color: colors.palette.white,
  } as ViewStyle,

  Container: {
    justifyContent: 'flex-end'
  } as ViewStyle,

  ModalContainer: {
    padding: 0,
    margin: 0
  },
  ContainerContent: {
    // flexDirection: 'column-reverse',
  },
  ViewContainer: {
    backgroundColor: colors.palette.white,
    borderTopLeftRadius: 32,
    borderTopRightRadius: 32,
    padding: 24,
    minHeight: 390,
    alignItems: 'center',
  } as ViewStyle,

  ChangeUsernameText: {
    fontSize: 16,
    lineHeight: 20,
    fontFamily: fonts.semibold,
    marginTop: 14
  } as TextStyle,

  AlertContainer: {
    marginTop: 16,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.palette.redFFF,
    paddingHorizontal: 25,
    height: 24,
    borderRadius: 4
  } as ViewStyle,

  AlertImage: {
    width: 16,
    height: 16,
    marginRight: 8
  },
  AlertText: {
    fontSize: 12,
    fontFamily: fonts.medium,
    color: colors.palette.redF27
  },
  InputContainer: {
    width: '100%',
    marginTop: 24
  },
  NoteContainer: {
    marginTop: 20,
    flexDirection: 'row',
    backgroundColor: colors.palette.greyF2,
    paddingHorizontal: 8,
    paddingVertical: 4,
    minHeight: 32,
    borderRadius: 4,
    width: '100%'
  } as ViewStyle,

  NoteImage: {
    width: 12,
    height: 12,
    marginRight: 5
  },

  NoteText: {
    fontSize: 10,
    color: colors.palette.gre7A7
  } as TextStyle,

  ErrorText: {
    fontSize: 10,
    color: colors.error,
    marginHorizontal: 10,
    height: 31,
    marginTop: -6,
  } as TextStyle,

  ContinueButtonContainer: {
    marginTop: 4,
    height: 42,
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle,

  ContinueButtonText: {
    fontSize: 14,
    lineHeight: 17,
    color: colors.palette.gre7A7,
    textAlign: 'center'
  } as TextStyle,

  Input: {
    color: colors.palette.grey36
  } as TextStyle,

  InputPlaceholder: {
    color: colors.palette.grey909
  } as TextStyle

})
