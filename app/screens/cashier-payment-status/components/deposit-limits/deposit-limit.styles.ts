import { fonts } from '@theme'
import { StyleSheet, TextStyle, ViewStyle } from 'react-native'

export const makeStyles = (colors: any) =>
  StyleSheet.create({
    Container: {
      marginVertical: 24
    } as ViewStyle,

    TitleText: {
      fontFamily: fonts.medium,
      fontSize: 14,
      color: colors.palette.black00,
      marginHorizontal: 16
    } as TextStyle
  })
