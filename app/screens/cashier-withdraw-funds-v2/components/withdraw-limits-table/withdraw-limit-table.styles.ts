import { fonts } from '@theme'
import { StyleSheet } from 'react-native'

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
    },
    LimitRowsContainer: {
      marginBottom: -12
    },
    LimitRows: {
      marginBottom: 12,
      paddingVertical: 16,
      paddingHorizontal: 12,
      borderRadius: 8,
      borderWidth: 1,
      borderColor: colors.palette.greyE9E,
      backgroundColor: colors.palette.grey95
    },
    LimitTextRows: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center'
    },
    LimitTypeText: {
      fontSize: 14,
      fontFamily: fonts.medium,
      marginBottom: 4,
      color: colors.palette.grey373
    },
    LimitCountText: {
      fontSize: 12,
      fontFamily: fonts.semibold,
      color: colors.palette.green4E
    },
    LimitFeeText: {
      fontSize: 10,
      color: colors.palette.grey909
    },
    Flex1: {
      flex: 1
    },
    LimitMarginText: {
      marginRight: 2
    },
    LimitLeftText: {
      fontSize: 9,
      color: colors.palette.black80,
      textAlign: 'right'
    },
    LimitLeftRedText: {
      color: colors.palette.redD5
    },
    FeeRowStyle: {
      flexDirection: 'row',
      alignItems: 'center',
      paddingRight: 4,
      flex: 1,
      flexWrap: 'wrap'
    },
    AicFeeRowStyle: {
      flexDirection: 'row',
      alignItems: 'center',
      paddingRight: 4,
      flexWrap: 'wrap'
    },
    LimitStarText: {
      fontSize: 9,
      fontFamily: fonts.semibold,
      color: colors.palette.black18
    },
    LimitMonthlyText: {
      fontSize: 10,
      fontFamily: fonts.bold,
      color: colors.palette.grey909,
      paddingRight: 3
    },
    AicIcon: {
      width: 16,
      height: 16,
      marginRight: 4,
      marginBottom: 4
    },
    AicLimitRows: {
      // marginBottom: 12,
      paddingVertical: 16,
      paddingHorizontal: 12,
      borderRadius: 8,
      borderWidth: 1,
      borderColor: colors.palette.greyE9E,
      backgroundColor: colors.palette.grey95,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between'
    },
    AicPrimaryContainer: {
      flexDirection: 'row',
      alignItems: 'center'
    },
    MarginBottom: {
      marginBottom: 12
    },
    MarginTop: {
      marginTop: 16
    }
  })
