import { createStyleSheet, fonts } from '@theme'
import { TextStyle } from 'react-native'

export const makeStyles = createStyleSheet((colors) => ({
  StartsInValueBox: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'center',
    marginBottom: 8
  } as ViewStyleType,
  StartsInValueNoMargin: {
    marginRight: 0
  } as ViewStyleType,
  StartsInValueText: {
    flexDirection: 'row',
    textAlign: 'center',
    fontFamily: fonts.medium,
    fontSize: 14,
    lineHeight: 20,
    color: colors.palette.yellow03
  } as TextStyle,

  StartsInValueTextWidth: {
    marginBottom: 1,
    width: 24,
    textAlign: 'right'
  } as TextStyle,

  StartsInUnitText: {
    fontSize: 10,
    lineHeight: 20,
    fontFamily: fonts.medium,
    marginRight: 2,
    color: colors.palette.yellow03
  } as TextStyle,

  StartsInUnitTextDays: {
    fontSize: 14
  } as TextStyle
}))
