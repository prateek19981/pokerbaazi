import { fonts } from '@theme'
import { StyleSheet } from 'react-native'

export const makeStyles = (colors: any) =>
  StyleSheet.create({
    KycLimitView: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: colors.palette.greenEA,
      borderRadius: 8,
      paddingHorizontal: 16,
      paddingVertical: 12
    },

    ShieldIcon: {
      height: 31,
      width: 28,
      marginRight: 12
    },

    KycLimitTitleView: {
      flex: 1
    },

    KycLimitTitle: {
      fontSize: 12,
      fontFamily: fonts.bold,
      color: colors.palette.green0F
    },

    KycLimitSubtitle: {
      fontSize: 10,
      fontFamily: fonts.medium,
      color: colors.palette.gre7A7
    },

    ArrowIcon: {
      height: 10,
      width: 18
    }
  })
