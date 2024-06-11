import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'

export const makeStyles = (colors: any) =>
  StyleSheet.create({
    TimerContainer: {
      backgroundColor: colors.palette.orange,
      justifyContent: 'center',
      alignItems: 'center',
      borderBottomRightRadius: 16,
      borderBottomLeftRadius: 16,
      paddingBottom: 8,
    } as ViewStyle,
    ResetText: {
      color: colors.palette.grey373,
      fontFamily: fonts.medium,
      fontSize: 14,
    } as TextStyle,
    TimeText: {
      color: colors.palette.grey373,
      fontFamily: fonts.bold,
      width: 70,
    } as TextStyle,
    LowerText: {
      color: colors.palette.grey373,
      fontFamily: fonts.medium,
      fontSize: 10,
    } as TextStyle,
    Row: {
      paddingTop: 8,
      marginTop: 12,
      flexDirection: 'row',
    } as ViewStyle,
  })
