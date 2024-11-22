import { StyleSheet, ViewStyle } from 'react-native'

export const makeStyles = (colors: any) =>
  StyleSheet.create({
    OtherBalanceCardView: {
      paddingHorizontal: 10,
      paddingRight: 0,
      justifyContent: 'center',
      backgroundColor: colors.cardViewBackgroundColor,
      marginHorizontal: 15,
      borderRadius: 12,
      marginVertical: 16,
      borderTopLeftRadius: 8,
      borderTopRightRadius: 8
    } as ViewStyle,

    BorderTop: {
      borderColor: colors.palette.black267,
      borderTopWidth: 0.5
    }

  })
