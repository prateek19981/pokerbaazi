import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'

export const makeStyles = (colors: any) =>
  StyleSheet.create({
    Container: {
      marginHorizontal: 16,
      marginTop: 16,
      borderRadius: 8,
      borderColor: colors.palette.greyE9E,
      borderWidth: 1,
    } as ViewStyle,

    ItemHeader: {
      flexDirection: 'row',
      padding: 16,
      alignItems: 'center',
    } as ViewStyle,

    HeaderTitle: {
      marginLeft: 8,
      flex: 1,
    },

    HeaderTitleText: {
      fontSize: 14,
      fontFamily: fonts.regular,
      color: colors.palette.black212,
      marginBottom: 4,
    } as TextStyle,

    HeaderSubTitleText: {
      fontSize: 11,
      fontFamily: fonts.regular,
      color: colors.palette.grey909,
    } as TextStyle,

    HeaderAmountText: {
      fontSize: 18,
      fontFamily: fonts.semibold,
      color: colors.palette.black212,
      textAlign: 'right',
    } as TextStyle,

    DepositAmountText: {
      color: colors.palette.green0F,
    } as TextStyle,

    ItemBody: {
      paddingHorizontal: 16,
      paddingBottom: 16,
      paddingTop: 8,
      flexDirection: 'row',
      borderBottomRightRadius: 7,
      borderBottomLeftRadius: 7,
      backgroundColor: colors.palette.grayF9,
    } as ViewStyle,

    ItemBodyFieldsContainer: {
      flex: 1,
    } as ViewStyle,

    FieldContainer: {
      marginTop: 8,
    } as ViewStyle,

    FieldContainerRow: {
      flexDirection: 'row',
      alignItems: 'center',
    } as ViewStyle,

    FieldName: {
      fontSize: 11,
      lineHeight: 18,
      fontFamily: fonts.regular,
      color: colors.palette.gre7A7,
    } as TextStyle,

    FieldValue: {
      fontSize: 11,
      lineHeight: 18,
      marginRight: 4,
      fontFamily: fonts.medium,
      color: colors.palette.grey373,
    } as TextStyle,
  })
