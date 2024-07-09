import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'

export const makeStyles = (colors: any, isDark: boolean) =>
  StyleSheet.create({
    DailyLimitContainer: {
      marginTop: 4,
      marginBottom: 8,
      borderRadius: 8,
      backgroundColor: isDark ? colors.palette.lightOrange15 : colors.palette.gold0EB,
      paddingVertical: 10,
      paddingHorizontal: 16
    },

    CenteredRow: {
      flexDirection: 'row',
      alignItems: 'center',
    } as ViewStyle,

    SectionHeading: {
      color: isDark ? colors.palette.greyD3D : colors.palette.black80,
      fontSize: 12,
    } as TextStyle,

    SectionBoldText: {
      fontSize: 12,
      fontFamily: fonts.medium,
      textAlignVertical: 'center',
      alignSelf: 'center',
      alignItems: 'center',
      color: isDark ? colors.palette.white : colors.palette.black,
    } as TextStyle,

    Flex1: {
      flex: 1,
    } as ViewStyle,
  })
