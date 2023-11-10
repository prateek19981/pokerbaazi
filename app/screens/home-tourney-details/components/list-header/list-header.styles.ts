import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'

const BORDER_RADIUS = 12
export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  Container: {
    borderRadius: BORDER_RADIUS,
    marginBottom: 8,
    marginHorizontal: 16,
    padding: 20,
    paddingVertical: 8,
    flexDirection: 'row',
    alignContent: 'center',
    justifyContent: 'space-around'
  } as ViewStyle,

  ContentContainer: {
    alignItems: 'center',
    justifyContent: 'center'
  } as ViewStyle,

  FirstContainer: {

  } as ViewStyle,

  TextIconContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center'
  } as ViewStyle,

  LabelContainer: {
    flexDirection: 'row',
    marginTop: 4,
  } as ViewStyle,

  ImageStyle: {
    height: 19,
    width: 19,
  },

  Value: {
    marginLeft: 10,
    fontSize: 16,
    color: isDark ? colors.palette.whiteEA : colors.palette.black00,
    fontFamily: fonts.medium,
  } as TextStyle,

  Label: {
    fontSize: 12,
    color: colors.palette.grey9D,
    fontFamily: fonts.regular,
  } as TextStyle
})
