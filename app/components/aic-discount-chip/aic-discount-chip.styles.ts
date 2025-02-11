import { fonts } from '@theme'
import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'

export const makeStyles = (colors: any, isDark: boolean) =>
  StyleSheet.create({
    DiscountChipContainer: {
      justifyContent: 'space-between',
      flexDirection: 'row',
      alignItems: 'center',
      height: 23,
      position: 'relative',
      borderRadius: 4,
      borderWidth: 0.2,
      borderColor: colors.palette.blackdull,
      paddingHorizontal: 5
    } as ImageStyle,

    DiscountChipImage: {
      position: 'absolute',
      bottom: 0,
      right: 0,
      width: 90,
      height: '100%'
    } as ImageStyle,

    DiscountContainerLeft: {
      flexDirection: 'row',
      alignItems: 'center'
    } as ViewStyle,

    DiscountChipText: {
      fontSize: 10,
      fontFamily: fonts.semibold,
      color: colors.palette.blackdull2,
      marginLeft: 4
    } as TextStyle,

    originalAmount: {
      fontSize: 10,
      fontFamily: fonts.regular,
      color: colors.palette.blackdull2,
      marginLeft: 4,
      textDecorationLine: 'line-through'
    } as TextStyle,

    discountAmount: {
      fontSize: 10,
      fontFamily: fonts.bold,
      color: colors.palette.blackdull2,
      marginLeft: 4
    } as TextStyle,

    infoIcon: {
      color: colors.palette.blackd,
      fontWeight: 'bold'
    } as TextStyle,
    MemberIcon: {
      width: 24,
      height: 24,
      alignSelf: 'center',
      marginRight: 4
    } as ImageStyle
  })