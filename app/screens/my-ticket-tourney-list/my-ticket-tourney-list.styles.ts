import { ViewStyle } from 'react-native'
import { createStyleSheet, fonts } from '@theme'

export const makeStyles = createStyleSheet((colors) => ({
  ListWrapper: {
    flex: 1,
    marginTop: 0,
    backgroundColor: colors.screenBackgroundColorHigh
  } as ViewStyle,

  ScreenHeader: {
    fontSize: 12,
    fontFamily: fonts.regular,
    lineHeight: 24,
    color: colors.palette.white
  } as ViewStyle

}))
