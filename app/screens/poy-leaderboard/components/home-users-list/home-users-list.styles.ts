import { createStyleSheet, fonts } from '@theme'
import { TextStyle, ViewStyle } from 'react-native'

export const makeStyles = createStyleSheet((colors) => ({
  HomeUserListContainer: {
    marginVertical: 12,
    backgroundColor: colors.palette.black00,
    position: 'relative'
  } as ViewStyle,

  DisplayNone: {
    display: 'none'
  },

  ViewButton: {
    marginBottom: 12,
    marginHorizontal: 16,
    borderColor: colors.palette.greyA6A,
    borderWidth: 0.5,
    backgroundColor: colors.palette.black00,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 8
  } as ViewStyle,

  ViewButtonText: {
    color: colors.palette.greyD3D,
    fontSize: 14,
    fontFamily: fonts.medium,
    lineHeight: 24
  } as TextStyle
}))
