import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'

export const makeStyles = (colors: any) =>
  StyleSheet.create({
    ManualKycStyle: {
      flexGrow: 1,
      paddingHorizontal: 16,
      backgroundColor: colors.palette.white,
      paddingBottom: 24,
    } as ViewStyle,

    ManualKycTitle: {
      marginTop: 30,
      marginBottom: 8,
      color: colors.palette.black212,
      fontSize: 16,
      fontFamily: fonts.medium,
    } as TextStyle,

    ManualKycSubtitle: {
      color: colors.palette.black80,
      fontSize: 12,
      lineHeight: 16,
      marginBottom: 40,
    } as TextStyle,

    OptionRow: {
      flexDirection: 'row',
      alignItems: 'center',
      height: 48,
      paddingHorizontal: 13,
      borderRadius: 8,
      backgroundColor: colors.palette.grey8F8,
      marginBottom: 10,
    } as ViewStyle,

    ImageStyle: {
      width: 32,
      height: 32,
      marginRight: 13,
    } as ImageStyle,

    SlideTitle: {
      color: colors.palette.black212,
      fontSize: 16,
      flex: 1,
    } as TextStyle,

    ArrowIcon: {
      height: 16,
      width: 16,
      marginRight: 4,
      transform: [{ rotate: '-90deg' }],
    } as ImageStyle,
  })
