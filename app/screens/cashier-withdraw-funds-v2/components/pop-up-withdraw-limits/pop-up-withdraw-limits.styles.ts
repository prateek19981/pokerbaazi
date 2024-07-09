import { StyleSheet } from 'react-native'
import { fonts } from '@theme'

export const makeStyles = (colors: any, isDark: boolean) =>
  StyleSheet.create({
    WithdrawLimitsPopup: {
      paddingHorizontal: -20,
      marginHorizontal: -20,
      width: '100%',
      marginBottom: 20,
      marginTop: 16,
    },

    WithdrawLimitNote: {
      color: isDark ? colors.palette.greyF2 : colors.palette.greyFC,
      marginBottom: 20,
      marginHorizontal: 4,
      lineHeight: 20,
    },

    WithdrawLimitsTableContainer: {},

    SemiBoldText: {
      fontFamily: fonts.semibold,
      lineHeight: 26,
    },
  })
