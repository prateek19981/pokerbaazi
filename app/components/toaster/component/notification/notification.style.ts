import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'

export const styles = StyleSheet.create({
   ModalContainerStyle: {
      alignSelf: 'flex-start',
      alignItems: 'center',
      height: 120,
      paddingHorizontal: 9,
      width: '100%',
   } as ViewStyle,
   Container: {
      display: 'flex',
      flexDirection: 'row',
      backgroundColor: colors.palette.black50,
      padding: 9,
      borderRadius: 16,
      alignItems: 'center',
      minWidth: '100%',
   } as ViewStyle,
   Title: {
      fontFamily: fonts.semibold,
      fontSize: 14,
      color: colors.palette.white,
   } as TextStyle,
   Body: {
      fontFamily: fonts.regular,
      fontSize: 11,
      color: colors.palette.greyDC,
   } as TextStyle,
   IconImage: {
      height: 40,
      width: 40,
      marginRight: 8,
   } as ImageStyle,
   WithImageView: {
      width: '85%'
   } as ViewStyle,
})