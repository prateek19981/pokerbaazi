import { createStyleSheet } from '@theme'
import { ImageStyle, ViewStyle } from 'react-native'

export const makeStyles = createStyleSheet(() => ({
  UpDownIconView: {
    width: 16,
    height: 16
  } as ViewStyle,

  UpDownIcon: {
    width: 16,
    height: 16
  } as ImageStyle,

  MarginTop: { marginTop: 1.5 }
}))
