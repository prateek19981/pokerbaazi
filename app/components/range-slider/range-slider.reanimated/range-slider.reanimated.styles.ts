import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  SliderContainer: {
    justifyContent: 'center',
    alignSelf: 'center',
    paddingVertical: 25,
  } as ViewStyle,
  SliderBack: {
    height: 10,
    backgroundColor: colors.palette.greyBDB,
    borderRadius: 20,
  } as ViewStyle,
  SliderFront: {
    height: 10,
    backgroundColor: colors.palette.blue066,
    borderRadius: 20,
    position: 'absolute',
  } as ViewStyle,
  Thumb: {
    left: -20,
    position: 'absolute',
  } as ViewStyle,
  ThumbImage: {
    width: 44,
    height: 22,
  } as ImageStyle,
  MinLabel: {
    bottom: 20,
    position: 'absolute',
    alignItems: 'center',
    width: 50,
    left: 3,
  } as ViewStyle,
  MinLabelText: {
    color: colors.palette.redF27,
    fontSize: 16,
  } as TextStyle,
  SingleText: {
    top: 52,
    color: isDark ? colors.palette.white : colors.palette.black212,
  } as TextStyle,
  MaxLabel: {
    top: 20,
    position: 'absolute',
    alignItems: 'center',
    width: 50,
  } as ViewStyle,
  MaxLabelText: {
    color: colors.palette.green22,
    fontSize: 16,
  } as TextStyle,
  NormalText: {
    color: isDark ? colors.palette.white : colors.palette.black212,
  } as TextStyle,
  BuyInText: {
    paddingHorizontal: 16,
    marginTop: 16,
    fontSize: 12,
    color: isDark ? colors.palette.white : colors.palette.black212,
  } as TextStyle,
  AutoTopupText: {
    paddingHorizontal: 16,
    marginTop: 16,
    fontSize: 12,
    color: isDark ? colors.palette.white : colors.palette.black212,
  } as TextStyle,
})
