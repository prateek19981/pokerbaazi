import { colors, fonts } from '@theme'
import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'

export const styles = StyleSheet.create({
  DiscountChipContainer: {
    justifyContent: 'space-between',
    flexDirection: 'row',
    alignItems: 'flex-end',
    height: 31,
    position: 'relative',
    borderRadius: 4
  } as ImageStyle,

  NonAicDiscountChipContainer: {
    justifyContent: 'space-between',
    flexDirection: 'row',
    borderRadius: 4,
    height: 26
  } as ImageStyle,

  DiscountChipImage: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: 90,
    height: '100%'
  } as ImageStyle,

  DiscountTextContainer: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-between'
  } as ViewStyle,

  DiscountTextContainerReverse: {
    flex: 1,
    flexDirection: 'row-reverse',
    justifyContent: 'space-between',
    marginLeft: 8
  } as ViewStyle,

  DiscountContainerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between'
  } as ViewStyle,

  DiscountContainerRight: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginHorizontal: 8
  } as ViewStyle,

  DiscountChipText: {
    fontSize: 12,
    fontFamily: fonts.semibold,
    color: colors.palette.brown1d
  } as TextStyle,

  OriginalAmount: {
    fontSize: 10,
    fontFamily: fonts.medium,
    color: colors.palette.gre7A7,
    marginLeft: 2,
    textDecorationLine: 'line-through'
  } as TextStyle,

  DiscountAmount: {
    fontSize: 12,
    fontFamily: fonts.bold,
    color: colors.palette.green0F,
    marginLeft: 4
  } as TextStyle,

  SaveText: {
    fontSize: 12,
    fontFamily: fonts.semibold,
    color: colors.palette.black933
  } as TextStyle,

  InfoIcon: {
    marginLeft: 4,
    width: 12,
    height: 12,
    color: colors.palette.black
  } as TextStyle,

  MemberIcon: {
    width: 24,
    height: 24,
    alignSelf: 'center'
  } as ImageStyle
})
