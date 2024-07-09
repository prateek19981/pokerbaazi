import { StyleSheet, ViewStyle } from 'react-native'

export const makeStyles = (colors: any, isDark: boolean) =>
  StyleSheet.create({
    WithdrawSettingsNoteContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      paddingHorizontal: 16,
      paddingVertical: 10,
      backgroundColor: isDark ? colors.palette.brown4A : colors.palette.yellowE6,
    },
    SettingsPendingIconContainer: {
      height: '100%',
    },
    PendingIcon: {
      height: 19.2,
      width: 19.2,
    },
    WithdrawSettingsNote: {
      fontSize: 12,
      color: isDark ? colors.palette.white : colors.palette.black212,
    },
    WithdrawSettingsNoteBox: {
      marginLeft: 8,
      flex: 1,
    },
    WithdrawSettingsNoteSubTitle: {
      fontSize: 10,
      color: colors.palette.gre7A7,
    },
    SettingsArrowContainer: {
      marginRight: 10,
    } as ViewStyle,

    TriangleContainer: {
      position: 'absolute',
      right: 30,
      top: -10,
      width: 14,
      height: 7,
    },

    Triangle: {
      width: 14,
      height: 7,
      backgroundColor: colors.palette.transparent,
      borderStyle: 'solid',
      borderLeftWidth: 7,
      borderRightWidth: 7,
      borderBottomWidth: 10,
      borderRightColor: colors.palette.transparent,
      borderLeftColor: colors.palette.transparent,
      borderBottomColor: isDark ? colors.palette.brown62 : colors.palette.pinkE1,
    },

    TriangleInside: {
      width: 14,
      height: 7,
      zIndex: 1,
      backgroundColor: colors.palette.transparent,
      borderStyle: 'solid',
      borderLeftWidth: 7,
      borderRightWidth: 7,
      borderBottomWidth: 10,
      borderRightColor: colors.palette.transparent,
      borderLeftColor: colors.palette.transparent,
      borderBottomColor: isDark ? colors.palette.brown4A : colors.palette.whiteF6,
      marginTop: -8,
    },
  })
