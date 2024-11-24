import { HEADER_HEIGHT } from '@components'
import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'

const ARROW_SIZE = 12

export const styles = StyleSheet.create({
  Container: {
    backgroundColor: colors.screenBackgroundColorHigh,
    flex: 1
  } as ViewStyle,

  HeaderContainerStyle: {
    backgroundColor: colors.palette.transparent,
    position: 'absolute',
    top: 0,
    left: 0
  } as ViewStyle,

  HeaderRightComponentContainer: {
    flexDirection: 'row',
    alignItems: 'center'
  } as ViewStyle,

  SearchIcon: {
    // height: 24,
    // width: 24,
    // marginRight: 8
  } as ImageStyle,

  // Description tool tip style

  IconQuestion: {
    justifyContent: 'center',
    alignItems: 'center',
    height: 24,
    width: 24,
    marginLeft: 16
  },

  ToolTipContainer: {
    position: 'absolute',
    top: HEADER_HEIGHT - 10,
    right: -16
  } as ViewStyle,

  ToolTipContentContainer: {
    borderRadius: 12,
    width: 300,
    backgroundColor: colors.tooltipColor,
    zIndex: 99,
    paddingVertical: 16,
    paddingHorizontal: 10,
    justifyContent: 'center',
    alignContent: 'center',
    alignItems: 'flex-start'
  } as ViewStyle,

  DescriptionText: {
    color: colors.palette.white,
    fontSize: 12,
    fontFamily: fonts.medium
  } as TextStyle,

  KnowMoreText: {
    marginTop: 10,
    color: colors.palette.white,
    fontSize: 12,
    fontFamily: fonts.semibold
  } as TextStyle,

  ToolTipArrow: {
    position: 'absolute',
    top: -ARROW_SIZE / 2,
    right: 20,
    height: ARROW_SIZE,
    width: ARROW_SIZE,
    backgroundColor: colors.tooltipColor,
    borderLeftColor: colors.palette.transparent,
    borderRightColor: colors.palette.transparent,
    borderBottomColor: colors.palette.white,
    transform: [{ rotate: '45deg' }]
  }
})
