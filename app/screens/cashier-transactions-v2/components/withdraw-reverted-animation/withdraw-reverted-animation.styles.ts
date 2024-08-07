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
      borderRadius: 16,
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
      marginHorizontal: 16,
      marginBottom: 16,
      borderRadius: 54,
    },
    WithdrawRefundText: {
      color: colors.palette.grey373,
      paddingHorizontal: 16,
      paddingVertical: 8,
      fontSize: 11,
      flex: 1,
      textAlign: 'center'
    },
  })
