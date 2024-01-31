import { StyleSheet, ViewStyle } from 'react-native'

export const makeStyles = (colors: any, isDark: boolean) =>
  StyleSheet.create({
    Container: {
      paddingHorizontal: 6,
    } as ViewStyle,

    PlaceholderStyle: {
      backgroundColor: isDark ? colors.palette.black81C : colors.palette.white,
      fontSize: 14,
      paddingHorizontal: 6,
      marginTop: 14,
      marginHorizontal: 10,
      color: isDark ? colors.palette.white : colors.palette.grey54F,
    },
    ErrorPlaceholderStyle: {
      backgroundColor: isDark ? colors.palette.grey81C : colors.palette.white,
      fontSize: 14,
      paddingHorizontal: 6,
      marginTop: 12,
      marginHorizontal: 10,
      color: colors.palette.redD5,
    },
    BetterInputContainer: {
      paddingVertical: 10,
      borderWidth: 1,
      borderColor: isDark ? colors.palette.white0E9 : colors.palette.grey54F,
      borderRadius: 8,
      paddingHorizontal: 10,
    },
    ErrorInputContainer: {
      paddingVertical: 10,
      borderWidth: 1,
      borderColor: colors.palette.redD5,
      borderRadius: 8,
      paddingHorizontal: 10,
    },
    ErrorTextStyle: {
      marginTop: 12,
      color: colors.palette.redD5,
      height: 50,
      marginLeft: 0,
    },
  })
