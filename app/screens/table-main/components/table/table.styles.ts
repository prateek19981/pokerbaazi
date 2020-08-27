import { StyleSheet, ViewStyle } from 'react-native'
import { colors } from '@theme'

const scale = 1

export const styles = StyleSheet.create({
  Container: {
    flex: 1,
    backgroundColor: colors.palette.black1A
  } as ViewStyle,

  BottomMenu: {
    flexDirection: 'row',
    bottom: 70 * scale,
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    position: 'absolute',
    width: '100%',
    zIndex: 1,
  },

  bottomButton: {
    height: 40 * scale,
    width: 40 * scale,
  },
})
