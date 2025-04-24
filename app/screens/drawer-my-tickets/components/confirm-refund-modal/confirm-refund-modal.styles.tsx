import { fonts } from '@theme'
import { StyleSheet, TextStyle } from 'react-native'

export const makeStyles = (colors: any) =>
  StyleSheet.create({
    ConfirmRefundBodyText: {
      color: colors.palette.greyFC,
      fontSize: 12,
      fontFamily: fonts.medium
    } as TextStyle
  })
