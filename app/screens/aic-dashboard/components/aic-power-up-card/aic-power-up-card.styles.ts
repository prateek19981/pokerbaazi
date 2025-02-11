import { fonts } from '@theme'
import { StyleSheet } from 'react-native'

export const makeStyles = (colors) =>
  StyleSheet.create({
    ActivateText: {
      color: colors.palette.white,
      fontSize: 10,
      fontFamily: fonts.semibold
    },
    ActivateTextStyle: {
      opacity: 0
    },

    AnimatedTextContainer: {
      overflow: 'hidden'
    },

    PowerUpCardContainer: {
      backgroundColor: colors.palette.yellowB8,
      marginHorizontal: 16,
      borderRadius: 16
    },

    NoEarningsCard: {
      borderRadius: 16,
      backgroundColor: colors.palette.whiteF3,
      padding: 16,
      flexDirection: 'row',
      alignItems: 'center'
    },

    RowCenter: {
      flexDirection: 'row',
      alignItems: 'center'
    },

    NoEarningsContainer: {
      marginTop: 32
    },

    PowerUpCount: {
      borderRadius: 4,
      width: 5,
      height: 10,
      backgroundColor: colors.palette.greyCE,
      marginHorizontal: 2
    },

    PowerUpActiveCount: {
      backgroundColor: colors.palette.goldE5
    },

    NoEarningsText: {
      color: colors.palette.grey373,
      fontSize: 14,
      fontFamily: fonts.semibold,
      marginRight: 4
    },
    ActivateButton: {
      backgroundColor: colors.palette.black281,
      borderRadius: 8,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      // paddingHorizontal: 16,
      // paddingVertical: 10,
      height: 32,
      width: 91
    },
    Flex1: {
      flex: 1
    },
    PowerUpInfoRow: {
      marginTop: 9,
      marginBottom: 5,
      marginHorizontal: 16,
      flexDirection: 'row',
      alignItems: 'center'
    },

    RakebackIcon: {
      width: 12,
      height: 14,
      marginRight: 6
    },

    InfoText: {
      color: colors.palette.grey373,
      fontSize: 10,
      fontFamily: fonts.medium
    },

    ClockIcon: {
      width: 12,
      height: 12,
      marginRight: 2
    },

    PowerUpIcon: {
      width: 16,
      height: 16,
      marginRight: 6
    },
    EndsInText: {
      color: colors.palette.whiteE6F,
      fontSize: 8
    },
    TimerText: {
      color: colors.palette.goldE5,
      fontSize: 10,
      fontFamily: fonts.bold
    },
    TimerContainer: {
      alignItems: 'center'
    },
    ButtonRocketLottie: {
      width: 56,
      height: 56,
      position: 'absolute',
      left: -8,
      top: -12
    }
  })
