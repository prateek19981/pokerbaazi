import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'

export const makeStyles = (colors: any) =>
  StyleSheet.create({
    Container: {
      justifyContent: 'space-between',
      flex: 1
    },
    GamePlayListItemContainer: {
      borderRadius: 16,
      borderWidth: 1,
      borderColor: colors.palette.greyE9E,
      marginHorizontal: 16,
      marginTop: 12
    },
    Flex1: {
      flex: 1
    },
    GameplayStacksResetContainer: {
      backgroundColor: colors.palette.whiteF9,
      marginTop: 16
    },
    GameplayStacksResetHeading: {
      padding: 16,
      borderBottomWidth: 1,
      borderBottomColor: colors.palette.greyD0
    },
    GameplayStacksResetHeadingText: {
      color: colors.palette.grey373,
      fontFamily: fonts.semibold,
      fontSize: 14,
    },

    MoreButtonContainer: {
      height: 12,
      alignItems: 'center'
    },

    MoreButton: {
      position: 'absolute',
      bottom: -12,
      paddingVertical: 4,
      paddingLeft: 12,
      paddingRight: 10,
      borderRadius: 16,
      borderWidth: 0.5,
      borderColor: colors.palette.blue430,
      backgroundColor: colors.palette.blueF4,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center'
    },

    MoreText: {
      color: colors.palette.blue67,
      marginRight: 4
    },

    GameplayTransactionsSeparator: {
      marginTop: 24,
      height: 1,
      width: '100%',
      backgroundColor: colors.palette.greyF2
    },

    StacksItemContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      paddingVertical: 16,
      marginHorizontal: 16
    },
    StacksItemSeparator: {
      borderBottomWidth: 0.5,
      borderBottomColor: colors.palette.greyD0
    },
    Heading: {
      flex: 1,
      flexDirection: 'row',
      alignItems: 'center'
    },
    AmountDetails: {
      flex: 1,
      flexDirection: 'row',
      alignItems: 'center',
      paddingTop: 4,
      fontSize: 14,
    },
    HeadingText: {
      color: colors.palette.black212,
      flex: 1,
      fontSize: 14,
    },
    TransactionTimeText: {
      fontSize: 10,
      color: colors.palette.grey909,
      flex: 1
    },
    AmountText: {
      fontSize: 14,
      color: colors.palette.black212,
      fontFamily: fonts.semibold
    },
    ProcessingFeeText: {
      color: colors.palette.black80,
      fontSize: 10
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
