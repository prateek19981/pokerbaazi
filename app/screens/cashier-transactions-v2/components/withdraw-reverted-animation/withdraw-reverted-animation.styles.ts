import { StyleSheet } from 'react-native'

export const makeStyles = (colors: any) =>
  StyleSheet.create({
    RevertedIconContainer: {
      position: 'absolute',
      alignItems: 'center',
      justifyContent: 'center',
      width: '100%',
      height: '100%',
      borderRadius: 8,
      overflow: 'hidden',
    },

    RevertedImage: {
      width: 135,
      height: 103,
    },

    RevertedBackground: {
      position: 'absolute',
      width: '100%',
      height: '100%',
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: colors.palette.white,
      opacity: 0.4,
    },

    BlurBackground: {
      position: 'absolute',
      height: '100%',
      width: '100%',
      borderRadius: 8,
      overflow: 'hidden',
    },

    BlurView: {
      width: '100%',
      height: '100%',
    },

    RevertedNormalView: {
      backgroundColor: colors.bottomTabNavigatorBackgroundColor,
      width: '100%',
      height: '100%',
      opacity: 0.8,
    },

    WithdrawRevertedGap: {
      marginTop: -16,
    },

    WithdrawRevertAnimationVisibility: {
      opacity: 0,
    },
    WithdrawFeeRefundContainer: {
      backgroundColor: colors.palette.greenED,
      paddingHorizontal: 16,
      paddingVertical: 8,
      borderBottomLeftRadius: 7,
      borderBottomRightRadius: 7,
    },
    WithdrawRefundText: {
      color: colors.palette.grey373,
      fontSize: 12,
      flex: 1,
    },
  })
