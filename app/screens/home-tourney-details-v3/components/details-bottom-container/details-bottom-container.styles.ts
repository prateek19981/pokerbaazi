import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'

const BORDER_RADIUS = 16

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  Container: {
    marginTop: 16,
    borderRadius: BORDER_RADIUS,
    backgroundColor: colors.cardViewBackgroundColor,
    borderWidth: 1,
    borderColor: isDark ? colors.palette.black0E : colors.palette.greyE9E,
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 6
  } as ViewStyle,

  ContentContainer: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    height: 44
  } as ViewStyle,

  ItemSeparator: {
    width: '100%',
    alignSelf: 'center',
    position: 'absolute',
    bottom: 0,
    backgroundColor: isDark ? colors.palette.grey36 : colors.palette.greyF5,
    height: 1
  } as ViewStyle,

  LabelContainer: {
    justifyContent: 'center',
    height: '100%'
  } as ViewStyle,

  ValueContainer: {
    flex: 1,
    flexDirection: 'row',
    height: '100%',
    alignItems: 'center'
  } as ViewStyle,

  Label: {
    color: colors.palette.grey909,
    fontFamily: fonts.medium,
    fontSize: 12
  } as TextStyle,

  Value: {
    color: colors.palette.black212,
    fontFamily: fonts.medium,
    fontSize: 12
  } as TextStyle,

  ValueSecondary: {

  } as TextStyle,

  ValueSecondaryBB: {
    fontSize: 10
  } as TextStyle,

  InfoIcon: {
    width: 10,
    height: 10,
    marginLeft: 4
  } as ImageStyle,

  RunTimeModalContainer: {
    width: '100%'
  } as ViewStyle,

  RunTimeModalRowContainer: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    height: 30
  } as ViewStyle,

  RunTimeModalRowValue: {
    flex: 1,
    flexDirection: 'row',
    height: '100%',
    alignItems: 'center',
    justifyContent: 'flex-end'
  } as ViewStyle,

  QualifyingStackModalContainer: {
    backgroundColor: colors.palette.blueF4
  } as ViewStyle,

  QualifyingStackModalText: {
    color: colors.palette.gre7A7
  } as TextStyle

})
