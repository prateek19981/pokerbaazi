import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'
import { Device } from '@utils'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({

  PaymentContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: 26,
    backgroundColor: colors.palette.blueB67,
    overflow: 'hidden'
  } as ViewStyle,

  HeaderIcon: {
    marginTop: 100,
    alignSelf: 'flex-end'
  } as ViewStyle,

  PendingNote: {
    backgroundColor: colors.palette.yellow0D4,
    padding: 10,
    borderRadius: 8,
    marginVertical: 20,
    alignItems: 'center',
  } as TextStyle,

  NoteTextPrimary: {
    fontSize: 16,
    fontFamily: fonts.medium,
  } as TextStyle,

  PrimaryCard: {
    backgroundColor: colors.cardViewBackgroundColor,
    paddingBottom: 24,
    borderRadius: 16,
    paddingTop: 130,
  } as ViewStyle,

  PaymentPending: {
    alignItems: 'center',
    paddingTop: 20,
  } as ViewStyle,

  CustomLottieView: {
    height: Device.horizontalScale(280),
    width: Device.horizontalScale(280),
  } as ViewStyle,

  ProcessingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
    marginTop: 9,
  } as ViewStyle,

  ProcessingText: {
    color: colors.palette.grey909,
    fontSize: 14,
    textAlign: 'center',
    marginLeft: 5,
  } as TextStyle,

  Timer: {
    color: colors.inverseBlackWhiteColor,
    fontSize: 45,
    fontFamily: fonts.semibold,
    textAlign: 'center',
  } as TextStyle,
})
