import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'
import { Device } from '@utils'

export const makeStyles = (colors: any, isDark: boolean) =>
  StyleSheet.create({
    InfoIconContainer: {
      height: 16,
      width: 16,
    },
    FlexGap: {
      flex: 1,
    },
    Container: { flexDirection: 'row', alignItems: 'center' },
    ProcessingFeeTitle: {
      fontFamily: fonts.regular,
      fontSize: 10,
      color: isDark ? colors.palette.white : colors.palette.black212,
    },

    ProcessingFeeValue: {
      fontFamily: fonts.medium,
      fontSize: 12,
      color: colors.palette.grey909,
      textDecorationLine: 'line-through',
    },

    ProcessingFeeValueFree: {
      fontFamily: fonts.medium,
      fontSize: 12,
      color: colors.palette.green4E,
    },

    ProcessingFeeValueDisc: {
      fontFamily: fonts.medium,
      fontSize: 12,
      color: isDark ? colors.palette.white : colors.palette.black212,
    },
    ProcessingFeeValueDiscFree: {
      fontFamily: fonts.medium,
      fontSize: 12,
      color: colors.palette.green4E,
    },
  })
