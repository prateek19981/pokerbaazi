import { colors } from '@theme'
import { StyleSheet } from 'react-native'

export const makeStyles = () =>
  StyleSheet.create({
    AutoRedeemBackground: {
      position: 'absolute',
      top: -1,
      right: -4,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: colors.palette.whiteED,
      borderColor: colors.palette.redF27,
      borderWidth: 0.5,
      borderTopLeftRadius: 3,
      borderBottomLeftRadius: 3,
      borderTopRightRadius: 10,
      zIndex: 2,
    },
    AutoRedeemText: {
      paddingVertical: 2,
      paddingHorizontal: 6,
      fontSize: 9,
      color: colors.palette.redF27,
    },
    Triangle: {
      position: 'absolute',
      width: 0,
      height: 0,
      borderTopWidth: 3,
      borderRightWidth: 0,
      borderBottomWidth: 3,
      borderLeftWidth: 3,
      borderLeftColor: colors.palette.redF27,
      borderRightColor: colors.palette.white,
      borderTopColor: colors.palette.white,
      borderBottomColor: colors.palette.white,
      transform: [{ rotate: '225deg' }],
      bottom: -4,
      right: 1,
    },
    SlideAnimationStyle: {
      backgroundColor: colors.palette.red118,
    },
  })
