import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts, colors } from '@theme'

export const styles = StyleSheet.create({
  TopContainer: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    flexDirection: 'row'
  } as ViewStyle,

  GameTypeTag: {
    minWidth: 68,
    alignSelf: 'flex-start',
    paddingVertical: 4,
    paddingHorizontal: 8,
    borderRadius: 2,
    alignItems: 'center',
    justifyContent: 'center'
  } as ViewStyle,

  GameTypeTagText: {
    color: colors.palette.white,
    fontSize: 10,
    lineHeight: 13,
    fontFamily: fonts.medium
  } as TextStyle,

  MainTopContainer: {
    marginBottom: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  } as ViewStyle,

  FlexContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  } as ViewStyle,

  Date: {
    fontSize: 10,
    lineHeight: 13,
    fontFamily: fonts.regular,
    color: colors.palette.grey909
  } as TextStyle,

  DividerContainer: {
    overflow: 'hidden',
    height: 1
  } as ViewStyle,

  DashedDivider: {
    borderStyle: 'dashed',
    borderWidth: 0.8,
    borderColor: colors.palette.greyD3D
  } as ViewStyle,

  MainBottomContainer: {
    paddingTop: 16
  } as ViewStyle,

  AofTag: {
    marginLeft: 6,
    width: '100%',
    height: '100%'
  } as ImageStyle,

  AofTagContainer: {
    width: 52,
    maxHeight: 20,
    alignSelf: 'center'
  } as ViewStyle
})
