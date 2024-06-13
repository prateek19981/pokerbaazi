import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'

export const makeStyles = (colors: any) =>
  StyleSheet.create({
    CardWrapper: {
      paddingHorizontal: 18,
      marginTop: 10,
    } as ViewStyle,

    CardInner: {
      marginBottom: 18,
      alignItems: 'center',
      justifyContent: 'center',
      paddingVertical: 10,
      paddingHorizontal: 16,
      backgroundColor: colors.cardViewBackgroundColor,
      borderRadius: 16,
    } as ViewStyle,

    CardHeaderText: {
      fontFamily: fonts.medium,
      fontSize: 14,
      color: colors.cardViewPrimaryLabelColor,
      marginBottom: 8,
      marginLeft: 4,
    } as TextStyle,

    ItemContainer: {
      width: '100%',
      marginVertical: 6,
    } as ViewStyle,

    FieldBetweenMargin: {
      marginTop: 10,
    } as ViewStyle,

    CardItemContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
    } as ViewStyle,

    FieldTextWrapper: {
      flex: 1,
    } as ViewStyle,

    TransText: {
      fontSize: 12,
      fontFamily: fonts.medium,
      color: colors.cardViewPrimaryLabelColor,
    } as TextStyle,

    DescText: {
      fontSize: 10,
      marginTop: 4,
      fontFamily: fonts.regular,
      color: colors.palette.grey90,
    } as TextStyle,

    RowCenter: {
      flexDirection: 'row',
      alignItems: 'center',
    } as ViewStyle,

    InputContainerText: {
      fontSize: 15,
      fontFamily: fonts.medium,
      color: colors.cardViewPrimaryLabelColor,
      textAlign: 'right',
    } as TextStyle,

    ErrorContainer: {
      alignItems: 'center',
      width: '100%',
      minHeight: 12,
      marginTop: 4,
    } as ViewStyle,

    ErrorText: {
      fontSize: 10,
      lineHeight: 12,
      fontFamily: fonts.regular,
      color: colors.palette.red06,
      textAlign: 'center',
    } as TextStyle,
  })
