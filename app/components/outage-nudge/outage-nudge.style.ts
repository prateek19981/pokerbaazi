import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { Device } from '@utils'
import { fonts } from '@theme'

const CONTAINER_MARGIN_TOP = Device.statusBarHeight
const MODAL_MAX_WIDTH = Device.screenWidth > 500 ? 500 : Device.screenWidth
const MODAL_WIDTH = MODAL_MAX_WIDTH - 30
export const NUDGE_CONTAINER_HEIGHT = Device.screenHeight * 0.4

export const makeStyles = (colors: any, isDark: boolean) =>
  StyleSheet.create({
    MainContainer: {
      position: 'absolute',
      top: -NUDGE_CONTAINER_HEIGHT,
      right: 0,
      left: 0,
      zIndex: 10,
      paddingTop: CONTAINER_MARGIN_TOP,
      alignItems: 'center',
    } as ViewStyle,

    Container: {
      width: MODAL_WIDTH,
      borderRadius: 8,
      borderWidth: 1,
      flexDirection: 'row',
      backgroundColor: colors.palette.orangeF5,
      paddingLeft: 13,
      paddingRight: 12,
      paddingVertical: 12,
      alignItems: 'center',
    } as ViewStyle,

    WarningStyle: {
      borderColor: colors.palette.redF27,
      backgroundColor: colors.palette.orangeF5,
    } as ViewStyle,

    ErrorStyle: {
      borderColor: colors.palette.red4C,
      backgroundColor: colors.palette.redF1,
    } as ViewStyle,

    TextContainer: {
      flex: 1,
      paddingLeft: 8,
      paddingRight: 16,
      minHeight: 55,
      justifyContent: 'center',
    } as ViewStyle,

    TitleStyle: {
      paddingBottom: 4,
      fontFamily: fonts.semibold,
      color: colors.palette.black212,
      fontSize: 12,
    } as TextStyle,

    SubTitleStyle: {
      fontFamily: fonts.medium,
      color: colors.palette.grey373,
      fontSize: 10,
    } as TextStyle,

    CancelStyle: {
      position: 'absolute',
      top: 4,
      right: 4,
    } as ViewStyle,
  })
