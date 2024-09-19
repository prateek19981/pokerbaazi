import { fonts } from '@theme'
import { StyleSheet } from 'react-native'

export const makeStyles = (colors: any) =>
  StyleSheet.create({
    LimitChange: {
      marginVertical: 16,
      padding: 12,
      backgroundColor: colors.palette.blueF4,
      borderRadius: 8
    },

    LimitChangeTitle: {
      fontSize: 12,
      lineHeight: 16,
      fontFamily: fonts.bold,
      marginBottom: 8,
      color: colors.palette.blue04
    },

    LimitChangeRow: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between'
    },

    MarginTop4: {
      marginTop: 4
    },

    OldLimitText: {
      fontSize: 16,
      lineHeight: 20,
      color: colors.palette.black212
    },

    NewLimitText: {
      fontSize: 16,
      lineHeight: 20,
      fontFamily: fonts.bold,
      color: colors.palette.black212
    },

    LimitArrowIcon: {
      width: 60,
      height: 20
    },

    LimitChangeSubTitle: {
      fontSize: 10,
      lineHeight: 16,
      fontFamily: fonts.semibold,
      color: colors.palette.black212
    }
  })
