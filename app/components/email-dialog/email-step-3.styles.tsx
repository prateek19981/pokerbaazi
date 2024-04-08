import { StyleSheet, ViewStyle, ImageStyle, TextStyle } from 'react-native'
import { fonts } from '@theme'

export const makeStyles = (colors: any) =>
  StyleSheet.create({
    Heading: {
      color: colors.palette.black212,
      fontSize: 16,
      fontFamily: fonts.semibold,
      marginBottom: 8,
    } as TextStyle,

    SubHeading: {
      color: colors.palette.grey646,
      fontSize: 12,
    } as TextStyle,

    RABEmailVerified: {
      color: colors.palette.black80,
      fontSize: 20,
      lineHeight: 24,
      fontFamily: fonts.medium,
      marginBottom: 8,
      alignSelf: 'center'
    } as TextStyle,

    EmailVerified: {
      color: colors.palette.black80,
      fontSize: 16,
      lineHeight: 24,
      fontFamily: fonts.medium,
      marginBottom: 8,
    } as TextStyle,

    FinancialStatementText: {
      color: colors.palette.black212,
      fontSize: 16,
      lineHeight: 24,
    } as TextStyle,

    SuccessfullySentText: {
      color: colors.palette.black212,
      fontSize: 16,
      lineHeight: 24,
      fontFamily: fonts.medium,
      marginBottom: 20,
    } as TextStyle,

    textAlignCenter: {
      textAlign: 'center',
    } as TextStyle,

    successView: {
      alignItems: 'center',
      paddingHorizontal: 16,
    } as TextStyle,

    CircleTickIcon: {
      height: 40,
      width: 40,
      marginVertical: 20,
    } as ImageStyle,

    OkayButton: {
      backgroundColor: colors.palette.blue04,
      justifyContent: 'center',
      alignItems: 'center',
      height: 48,
      borderRadius: 8,
      marginTop: 30,
      width: '100%',
    } as ViewStyle,

    OkayButtonText: {
      color: colors.palette.white,
      fontSize: 16,
    } as TextStyle,
  })
