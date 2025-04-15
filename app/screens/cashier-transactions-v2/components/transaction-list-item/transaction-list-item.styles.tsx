import { StyleSheet } from 'react-native'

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
        height: 0
      },
      shadowOpacity: 0.1,
      shadowRadius: 4,
      elevation: 5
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
    AicContainer: {
      borderRadius: 16
    },
    AicLinesBg: {
      position: 'absolute',
      width: 100,
      height: 40,
      bottom: 0,
      right: 0,
      zIndex: -10
    },
    AicLinesBgDeposit: {
      position: 'absolute',
      width: 100,
      height: 40,
      bottom: 30,
      right: -20,
      zIndex: 10
    },
    AicRakebackBg: {
      width: 40,
      height: 20
    }
  })
