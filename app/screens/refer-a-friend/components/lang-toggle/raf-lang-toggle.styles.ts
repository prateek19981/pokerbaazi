import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
export const ACTIVE_TRACK_COLOR = colors.palette.white24
export const INACTIVE_TRACK_COLOR = colors.palette.white24
export const THUMB_COLOR = colors.palette.whiteFFF
export const styles = StyleSheet.create({
  LangToggleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
    alignContent: 'center',
  } as ViewStyle,
  
  LangSwitchText: {
    marginRight: 4,
    fontSize: 11,
    fontFamily: fonts.regular,
    color: colors.palette.greyF2
  } as TextStyle,

  LangSwitchLottie: {
    width: 36,
    height: 36,
    marginBottom: 12,
  } as ViewStyle,

  ThumbStyle: { height: 20, width: 20 } as ViewStyle,
  ToggleStyle: { height: 24, width: 44 } as ViewStyle,
})
