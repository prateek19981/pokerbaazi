import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'

export const makeStyles = (colors: any) =>
  StyleSheet.create({
    Container: {
      marginVertical: 8,
      marginHorizontal: 16,
      borderRadius: 16,
      borderWidth: 1,
      borderColor: colors.palette.greyE9E,
      backgroundColor: colors.palette.white,
      shadowColor: colors.shadowColor,
      shadowOffset: {
        width: 0,
        height: 0,
      },
      shadowOpacity: 0.1,
      shadowRadius: 4,
      elevation: 5,
    },
    PaddingGap: {
      paddingTop: 7
    },

    GameBadgeMargin: {
      marginVertical: 14
    },

    RewardContainer: {
      borderWidth: 1,
      borderColor: colors.palette.brown7C,
      backgroundColor: colors.palette.whiteCF9
    },
  })
