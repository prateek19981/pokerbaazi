import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'

import { fonts } from '@theme'

export const makeStyles = (colors: any, isDark: boolean) =>
  StyleSheet.create({
    Container: {
      backgroundColor: isDark ? colors.palette.black : colors.palette.white,
      borderTopLeftRadius: 20,
      borderTopRightRadius: 20,
      paddingTop: 16,
      paddingHorizontal: 16,
    } as ViewStyle,

    TitleContainer: {
      flexDirection: 'row',
      alignItems: 'center',
    } as ViewStyle,

    TitleContentContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      paddingBottom: 20,
    } as ViewStyle,

    HeaderImage: {
      height: 32,
      width: 32,
      marginRight: 12,
    } as ImageStyle,

    HeaderTitle: {
      fontSize: 18,
      fontFamily: fonts.medium,
      color: isDark ? colors.palette.white : colors.palette.black212,
    } as TextStyle,

    Divider: {
      backgroundColor: colors.palette.grey70,
      height: 1,
      opacity: 0.14,
    } as ViewStyle,

    LedgerHeaderContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      paddingBottom: 8,
      paddingTop: 17,
    } as ViewStyle,

    HeaderGameTypeContainer: {
      flex: 0.6,
      alignItems: 'flex-start',
    } as ViewStyle,

    GameTypeContentContainer: {
      justifyContent: 'center',
      alignItems: 'center',
      flexDirection: 'row',
    } as ViewStyle,

    LedgerHeaderImage: {
      height: 16,
      width: 20,
    } as ImageStyle,

    LedgerHeaderText: {
      fontSize: 12,
      fontFamily: fonts.medium,
      color: colors.palette.black,
      marginTop: 4,
      marginLeft: 8,
    } as TextStyle,

    GeneralLedgerHeader: {
      alignItems: 'center',
      flex: 0.25,
    } as ViewStyle,

    PrizeContainer: {
      flex: 0.5,
      justifyContent: 'center',
      alignItems: 'flex-start',
    } as ViewStyle,

    Header: {
      flex: 1,
      flexDirection: 'row',
      paddingBottom: 14,
    } as ViewStyle,

    LeftContainer: {
      flex: 1.3,
      flexDirection: 'row',
      alignItems: 'center',
    } as ViewStyle,

    RightContainer: {
      flex: 1,
      alignItems: 'center',
      justifyContent: 'flex-start',
      flexDirection: 'row',
      paddingLeft: 10,
    } as ViewStyle,

    Heading: {
      fontSize: 12,
      fontFamily: fonts.medium,
      marginLeft: 5,
      color: colors.inverseBlackWhiteColor,
    } as TextStyle,

    ImageIcon: {
      width: 16,
      height: 16,
    } as ImageStyle,
  })
