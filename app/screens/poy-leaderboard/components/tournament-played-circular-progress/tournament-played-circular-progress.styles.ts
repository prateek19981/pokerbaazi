import { createStyleSheet, fonts } from '@theme'
import { ImageStyle, TextStyle, ViewStyle } from 'react-native'

export const makeStyles = createStyleSheet((colors) => ({
  StatContainer: {
    width: 180,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative'
  } as ViewStyle,

  ProgressBar: {
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 90
  } as ViewStyle,

  LabelContainer: {
    position: 'absolute',
    top: 35,
    left: 27,
    alignItems: 'center',
    justifyContent: 'center'
  } as ViewStyle,

  LabelInfoContainer: {
    padding: 6,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    paddingLeft: 8,
    height: 32,
    width: 123
  } as ViewStyle,

  LockStyle: {
    height: 24,
    width: 24
  } as ImageStyle,

  AnimatedNumberContainer: {
    paddingBottom: 8
  } as ViewStyle,

  LabelText: {
    color: colors.palette.black212,
    fontSize: 40,
    fontFamily: fonts.bold
  } as TextStyle,

  CategoryTextBox: {
    flexDirection: 'row',
    alignItems: 'center',
    marginLeft: 4
  },
  CategoryText: {
    color: colors.palette.grey4F,
    fontSize: 10,
    fontFamily: fonts.medium,
    marginRight: 3
  } as TextStyle,

  CategoryValueText: {
    color: colors.palette.grey4F,
    fontSize: 12,
    lineHeight: 16
  } as TextStyle,

  ValueLabelContainer: {
    position: 'absolute',
    bottom: 62,
    flexDirection: 'row',
    left: 5,
    right: -4,
    justifyContent: 'space-between'
  }
}))
