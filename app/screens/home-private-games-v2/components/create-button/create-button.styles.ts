import { StyleSheet, ViewStyle } from 'react-native'
import { fonts } from '@theme'

export const MIN_WIDTH = 48
export const MAX_WIDTH = 120

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  Container: {
    position: 'absolute',
    bottom: 70,
    right: 20,
    width: MAX_WIDTH,
    height: MIN_WIDTH,
    borderRadius: MAX_WIDTH / 2,
    borderWidth: 1,
    borderColor: colors.palette.greyDB,
    backgroundColor: colors.palette.whiteF9,
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
  } as ViewStyle,

  PlusButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  } as ViewStyle,

  PlusIcon: {
    width: MIN_WIDTH,
    height: MIN_WIDTH,
    alignItems: 'center',
    justifyContent: 'center',
  } as ViewStyle,

  Create: {
    width: MAX_WIDTH - MIN_WIDTH,
    fontFamily: fonts.medium,
    fontSize: 16,
  },
})
