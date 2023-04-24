import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'
import { Device } from '@utils'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({

  PaymentContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: colors.screenBackgroundColorLow,
    overflow: 'hidden'
  } as ViewStyle,

  HeaderIcon: {
    alignSelf: 'flex-end'
  } as ViewStyle,

  PendingNote: {
    backgroundColor: colors.palette.yellow0D4,
    padding: 10,
    borderRadius: 8,
    marginVertical: 20,
    alignItems: 'center',
    marginHorizontal: 26
  } as TextStyle,

  NoteTextPrimary: {
    fontSize: 16,
    fontFamily: fonts.medium,
  } as TextStyle,

  PaymentPending: {
    backgroundColor: colors.cardViewBackgroundColor,
    paddingBottom: 24,
    borderRadius: 16,
    paddingTop: 40,
    alignItems: 'center',
    marginHorizontal: 20,
  } as ViewStyle,

  CustomLottieView: {
    height: Device.horizontalScale(200),
    width: Device.horizontalScale(200),
  } as ViewStyle,

  ProcessingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 50,
    marginTop: 9,
  } as ViewStyle,

  ProcessingText: {
    color: colors.palette.grey909,
    fontSize: 14,
    textAlign: 'center',
    marginLeft: 5,
  } as TextStyle,

  Timer: {
    marginTop: 20,
    color: colors.inverseBlackWhiteColor,
    fontSize: 45,
    fontFamily: fonts.semibold,
    textAlign: 'center',
  } as TextStyle,
})
