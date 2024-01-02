import { fonts } from "@theme"
import { StyleSheet } from "react-native"

export const makeStyles = (colors: any, isDark: boolean) =>
  StyleSheet.create({
    RowCenter: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginTop: 1
    },
    HeadingColumnFlex: {
      flex: 0.3,
      alignItems: 'center',
      justifyContent: 'center'
    },
    ColumnFlex: {
      flex: 0.23,
      alignItems: 'center',
      justifyContent: 'center'
    },
    Heading: {
      fontSize: 10,
      color: isDark ? colors.palette.white : colors.palette.black212,
      fontFamily: fonts.medium
    },
    HeadingItemContainer: {
      paddingVertical: 8,
      backgroundColor: isDark ? colors.palette.black46 : colors.palette.blueF4
    },
    SubHeading: {
      color: isDark ? colors.palette.white : colors.palette.blue67,
      fontSize: 12,
      fontFamily: fonts.medium
    },
    RowItemContainer: {
      paddingVertical: 16,
      backgroundColor: isDark ? colors.palette.grey373 : colors.palette.greyF7
    },
    ErrorContainer: {
      backgroundColor: isDark ? colors.palette.red2424 : colors.palette.redFFF,
      borderWidth: isDark ? 1 : 0,
      borderColor: colors.palette.orange244
    },
    ErrorText: {
      color: isDark ? colors.palette.redF27 : colors.palette.redA80
    },
    BorderTopLeftRadius: {
      borderTopLeftRadius: 8
    },
    BorderTopRightRadius: {
      borderTopRightRadius: 8
    },
    BorderBottomLeftRadius: {
      borderBottomLeftRadius: 8
    },
    BorderBottomRightRadius: {
      borderBottomRightRadius: 8
    }

  })
