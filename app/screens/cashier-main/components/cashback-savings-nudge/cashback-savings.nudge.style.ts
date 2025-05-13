import { colors, fonts } from '@theme'
import { StyleSheet, ViewStyle } from 'react-native'

export const makeStyles = () =>
  StyleSheet.create({
    NudgeContainer: {
      borderRadius: 8,
      backgroundColor: colors.palette.white,
      marginHorizontal: 16,
      paddingVertical: 12,
      paddingHorizontal: 16,
      marginTop: 16
    } as ViewStyle,
    Image: {
      width: 48,
      height: 48
    },
    Container: {
      flexDirection: 'row',
      alignItems: 'center'
    },
    Text: {
      fontSize: 16,
      lineHeight: 24,
      fontFamily: fonts.semibold,
      color: colors.palette.blackOO
    },
    SubText: {
      fontSize: 12,
      lineHeight: 16,
      fontFamily: fonts.regular,
      color: colors.palette.grey7C
    },
    InfoIcon: {
      paddingHorizontal: 4
    },
    Row: {
      flexDirection: 'row',
      alignItems: 'center'
    },
    Content: {
      marginLeft: 20
    }
  })
