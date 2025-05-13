import { fonts } from '@theme'
import { Device } from '@utils'
import { StyleSheet } from 'react-native'

export const makeStyles = (colors: any) =>
  StyleSheet.create({
    MainContainer: {
      backgroundColor: colors.palette.white,
      flex: 1
    },
    ScrollableHeaderContainer: {
      backgroundColor: colors.palette.blue04
    },
    HeaderTitle: {
      fontSize: 24,
      backgroundColor: colors.palette.blue04
    },
    BreakdownContainer: {
      paddingTop: 24,
      backgroundColor: colors.palette.white,
      borderRadius: 12,
      marginHorizontal: 0,
      paddingHorizontal: 0,
      marginBottom: 80
    },
    ColumnHeaderRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      paddingHorizontal: 20,
      marginBottom: 8,
      marginTop: 4
    },
    ColumnHeaderText: {
      color: colors.palette.grey7C,
      fontSize: 12,
      fontFamily: fonts.medium,
      letterSpacing: 0.2
    },
    BreakdownTitle: {
      fontFamily: fonts.semibold,
      fontSize: 16,
      marginLeft: 20,
      marginTop: 16,
      marginBottom: 16,
      color: colors.palette.black212
    },
    BreakdownRow: {
      flexDirection: 'row',
      alignItems: 'center',
      paddingVertical: 12,
      marginHorizontal: 20,
      borderBottomWidth: 1,
      borderBottomColor: colors.palette.grayF6
    },
    LastBreakdownRow: {
      borderBottomWidth: 0
    },
    BreakdownImg: {
      marginRight: 16,
      width: 24,
      height: 24
    },
    BreakdownLabel: {
      flex: 1,
      fontSize: 14,
      color: colors.palette.grey646,
      fontFamily: fonts.regular
    },
    BreakdownValue: {
      fontSize: 15,
      color: colors.palette.black212,
      fontFamily: fonts.semibold
    },
    BreakdownTotalRow: {
      flexDirection: 'row',
      alignItems: 'center',
      paddingTop: 18,
      paddingBottom: Device.isIOS ? 28 : 18,
      paddingHorizontal: 16,
      justifyContent: 'space-between',
      backgroundColor: colors.palette.blueF4
    },
    BreakdownTotalLabel: {
      fontSize: 16,
      color: colors.palette.black212,
      fontFamily: fonts.bold
    },
    BreakdownTotalValue: {
      fontSize: 16,
      color: colors.palette.black212,
      fontFamily: fonts.bold
    },
    ScrollRoot: {
      flex: 1
    },
    ScrollContent: {
      flexGrow: 1
    }
  })
