import { fonts, getShadowStyle } from '@theme'
import { StyleSheet, ViewStyle } from 'react-native'

export const makeStyles = (colors: any) =>
  StyleSheet.create({
    Container: {
      marginTop: 20,
      borderRadius: 16,
      borderWidth: 1,
      borderColor: colors.palette.greyE9E,
      marginHorizontal: 16,
      borderCurve: 'continuous',
      backgroundColor: colors.cardViewBackgroundColor
    },

    ShadowContainer: {
      ...getShadowStyle(4)
    } as ViewStyle,

    TabBarStyle: {
      flexDirection: 'row'
    },

    TabBarCell: {
      height: 44,
      flex: 1,
      borderBottomColor: colors.palette.greyD3D,
      borderBottomWidth: 1,
      alignItems: 'center',
      justifyContent: 'center'
    },

    TabBarCellActive: {
      borderBottomColor: colors.palette.blue04,
      borderBottomWidth: 2
    },

    TabBarText: {
      textTransform: 'capitalize',
      fontSize: 14,
      color: colors.palette.gre7A7
    },

    TabBarTextActive: {
      marginTop: 1,
      fontSize: 14,
      fontFamily: fonts.semibold,
      color: colors.palette.blue04
    },

    LimitRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      paddingHorizontal: 16,
      paddingVertical: 12
    },

    LimitFirstRow: {
      paddingBottom: 8
    },

    LimitSecondRow: {
      paddingTop: 8
    },

    LimitText: {
      fontSize: 12,
      color: colors.palette.gre7A7
    },
    LimitBoldText: {
      fontSize: 12,
      color: colors.palette.black212,
      fontFamily: fonts.semibold
    }
  })
