import { createStyleSheet } from '@theme'
import { TextStyle, ViewStyle } from 'react-native'

export const makeStyles = createStyleSheet((colors) => ({
  Container: { paddingVertical: 8, paddingHorizontal: 16 } as ViewStyle,
  Row: { flexDirection: 'row', justifyContent: 'space-between' } as ViewStyle,
  PrimaryText: { fontSize: 12, lineHeight: 15, color: colors.palette.grey373 } as TextStyle,
  StandardText: { fontSize: 14, color: colors.palette.black212 } as TextStyle,
  Amount: { fontSize: 12, color: colors.palette.black212 } as TextStyle,
  SecondaryText: {fontSize: 10, lineHeight: 12, color: colors.palette.green0F, marginTop: 4} as TextStyle
}))
