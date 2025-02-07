import { createStyleSheet, fonts } from '@theme'
import { TextStyle } from 'react-native'

export const makeStyles = createStyleSheet((colors) => ({
  StartsInValueBox: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'center'
  } as ViewStyleType,

  StartsInValueText: {
    fontFamily: fonts.semibold,
    fontSize: 12,
    color: colors.palette.black212
  } as TextStyle,

  StartsInUnitText: {
    fontSize: 8,
    marginBottom: 1.5,
    marginRight: 4,
    color: colors.palette.grey646
  } as TextStyle,

  StartsInUnitTextExtended: {
    marginRight: 0
  } as TextStyle
}))
