import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'

export const makeStyles = (colors: any) =>
  StyleSheet.create({
    Container: {
      justifyContent: 'space-between',
      flex: 1
    },
    CoinsIcon: {
      width: 16,
      height: 16,
      marginRight: 2
    },
    SmallCardView: {
      marginTop: 8,
      marginHorizontal: 16,
      paddingHorizontal: 16,
      paddingVertical: 10,
      borderRadius: 16,
      backgroundColor: colors.palette.white,
      borderWidth: 1,
      borderColor: colors.palette.greyE9E
    } as ViewStyle,
    RowCenter: {
      flexDirection: 'row',
      alignItems: 'center'
    },
    RowTitle: {
      color: colors.palette.black212,
      fontSize: 14,
      fontFamily: fonts.medium
    },
    RowSubTitleValue: {
      color: colors.palette.black212,
      fontSize: 12,
      fontFamily: fonts.medium
    },
    RowSubTitle: {
      color: colors.palette.grey909,
      fontSize: 12
    },
    Flex1: {
      flex: 1
    },
    CoinDetailRow: {
      flexDirection: 'row',
      alignItems: 'center',
      marginVertical: 6
    },
    Separator: {
      marginTop: 16,
      height: 1,
      width: '100%',
      backgroundColor: colors.palette.greyF2
    },
    BottomCTAContainer: {
      paddingHorizontal: 8,
      paddingTop: 16,
      paddingBottom: 50,
      flexDirection: 'row',
      borderWidth: 1,
      borderColor: colors.palette.greyE9E,
      borderRadius: 0
    },
    InvoiceButton: {
      flex: 1,
      borderColor: colors.palette.blue67,
      borderWidth: 1,
      borderRadius: 8,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      marginHorizontal: 8,
      minHeight: 48
    },
    RepeatButton: {
      flex: 1,
      backgroundColor: colors.palette.blue67,
      borderRadius: 8,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      marginHorizontal: 16,
      minHeight: 48
    },
    Gap: {
      width: 16
    },
    InvoiceText: {
      color: colors.palette.blue67,
      fontSize: 16,
      fontFamily: fonts.medium
    },
    RepeatText: {
      color: colors.palette.white,
      fontSize: 16,
      fontFamily: fonts.medium
    },
  })
