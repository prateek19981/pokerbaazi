import { createStyleSheet, fonts } from '@theme'
import { TextStyle } from 'react-native'

export const makeStyles = createStyleSheet((colors) => ({
  StartsInValueBox: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    marginRight: 4
  } as ViewStyleType,
  StartsInValueNoMargin: {
    marginRight: 0
  } as ViewStyleType,
  StartsInValueText: {
    width: 34,
    flexDirection: 'row',
    textAlign: 'right',
    fontFamily: fonts.medium,
    fontSize: 24,
    color: colors.palette.orangeC3E
  } as TextStyle,

  StartsInUnitText: {
    fontSize: 16,
    marginBottom: 3,
    marginRight: 2,
    color: colors.palette.orangeC3E
  } as TextStyle
}))
