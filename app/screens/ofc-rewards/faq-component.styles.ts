import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'

export const makeStyles = (colors: any) =>
  StyleSheet.create({
    ParentContainerStyle: {
      backgroundColor: colors.screenBackgroundColorHigh,

      flex: 1,
    } as ViewStyle,
    LeftIcon: { width: 18, height: 18 } as ViewStyle,
    FaqContainer: {
      bottom: 30,
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      paddingVertical: 12,
      paddingHorizontal: 12,
      borderRadius: 8,
      borderColor: colors.palette.greyF2,
      borderWidth: 1,
      marginHorizontal: 12,
    } as ViewStyle,
    FaqText: { color: colors.palette.black80, fontSize: 12, fontFamily: fonts.medium } as TextStyle,
    HeaderInfoStyle: { width: 18, height: 18 } as ImageStyle,
  })
