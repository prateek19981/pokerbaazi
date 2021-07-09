import { StyleSheet, ViewStyle } from 'react-native'
import { colors } from '@theme'

export const styles = StyleSheet.create({
  ProgressBox: {
    height: 4,
    borderRadius: 2,
    backgroundColor: colors.palette.transparent,
    overflow: 'hidden',
    flexDirection: 'row-reverse'
  } as ViewStyle,

  ProgressFilled: {
    height: 4,
    overflow: 'hidden',
    backgroundColor: colors.palette.redCDD,
    zIndex: 10,
    width: '100%'
  } as ViewStyle,

  SvgContainer: {
    height: 4,
    borderRadius: 2,
    overflow: 'hidden',
    width: '100%',
    position: 'absolute',
    top: 0,
    zIndex: 1
  } as ViewStyle
})
