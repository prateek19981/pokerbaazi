import { StyleSheet, ViewStyle, TextStyle } from 'react-native'
import { fonts } from '@theme'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  Container: {
    marginHorizontal: 37,
    marginTop: 16,
    flexDirection: 'row',
  } as ViewStyle,
  IconContainer: {
    marginBottom: 10
  } as ViewStyle,
  Icon: {
    height: 33,
    width: 33
  },
  TextContainer: {
    justifyContent: 'center',
    flexShrink: 1,
    marginVertical: 10
  } as ViewStyle,
  Heading: {
    fontSize: 14,
    fontFamily: fonts.medium,
    color: isDark ? colors.palette.white : colors.palette.blue191,
    marginBottom: 5
  } as TextStyle,
  SubText: {
    fontSize: 12,
    color: isDark ? colors.palette.white : colors.palette.blue191,
    lineHeight: 16,
    letterSpacing: 0.048
  } as TextStyle,
  ItemContainer: {
    flexDirection: 'row',
    marginBottom: 16,
    alignItems: 'center',
  } as ViewStyle,
  StepperView: {
    width: 4,
    backgroundColor: isDark ? colors.palette.blue04B : colors.palette.blue45F,
    position: 'absolute',
    left: 15,
    height: '80%',
    borderRadius: 16,
    marginTop: 15
  } as ViewStyle,
  IconView: {
    alignItems: 'center',
    justifyContent: 'space-around',
    marginRight: 16,
  },
  TextView: {
    justifyContent: 'space-between',
  }
})
