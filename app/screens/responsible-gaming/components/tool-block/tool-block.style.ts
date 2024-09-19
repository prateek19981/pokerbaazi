import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'

export const makeStyles = (colors: any) =>
  StyleSheet.create({
    SmallCardView: {
      marginBottom: 10,
      height: 72,
      paddingHorizontal: 10,
      paddingVertical: 12,
      backgroundColor: colors.cardViewBackgroundColor,
      borderRadius: 12,
      flexDirection: 'row',
      alignItems: 'center'
    } as ViewStyle,

    ButtonTextContainer: {
      marginLeft: 12,
      flex: 1
    } as TextStyle,

    CardIconOffsetContainer: {
      marginLeft: 4,
      borderRadius: 8,
      backgroundColor: colors.palette.grey9FD,
      padding: 10,
      paddingHorizontal: 12
    } as ViewStyle,

    CardIconOffset: {
      height: 48,
      width: 48
    } as ImageStyle,

    NameText: {
      color: colors.palette.blue04,
      fontSize: 14,
      lineHeight: 17,
      fontFamily: fonts.semibold,
      marginBottom: 4
    } as TextStyle,

    DetailText: {
      color: colors.palette.grey646,
      fontSize: 12,
      lineHeight: 12,
      fontFamily: fonts.regular
    } as TextStyle
  })
