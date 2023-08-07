import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'

export const styles = StyleSheet.create({

  Container: {
    margin: 10,
  } as ViewStyle,

  InnerContainer: {
    margin: 1,
    padding: 5,
    paddingVertical: 10,
    paddingRight: 20,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.palette.greyB2F,
    borderRadius: 5,
  } as ViewStyle,

  TitleContainer: {
    flex: 1,
    paddingLeft: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
  } as ViewStyle,

  Title: {
    fontFamily: fonts.medium,
    color: colors.text,
    fontSize: 18,
  } as TextStyle,

  SubTitle: {
    fontFamily: fonts.regular,
    color: colors.palette.grey84,
    fontSize: 12,
  } as TextStyle,

  OpacityMask: {
    flex: 1,
    backgroundColor: colors.text,
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    opacity: 0.02,
  } as ViewStyle,

  StatDataWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.palette.greenF6C + 36,
    paddingHorizontal: 10,
    padding: 2,
    justifyContent: 'center',
    borderRadius: 4,
    alignSelf: 'baseline',
    marginTop: 8
  } as ViewStyle,

  StatIcon: {
    height: 16,
    width: 16,
    marginRight: 4,
  } as ImageStyle,

  StatText: {
    fontFamily: fonts.regular,
    color: colors.text,
  } as TextStyle,

})
