import { StyleSheet, TextStyle } from 'react-native'
import { colors, fonts } from '@theme'

export const ARROW_SIZE = 12

export const styles = StyleSheet.create({

  ToolTipContainer: {
    position: 'absolute',
  },

  ToolTipArrow: {
    top: -ARROW_SIZE / 2,
    left: 12,
    height: ARROW_SIZE,
    width: ARROW_SIZE,
    backgroundColor: colors.palette.green04,
    borderLeftColor: colors.palette.transparent,
    borderRightColor: colors.palette.transparent,
    borderBottomColor: colors.palette.white,
    shadowColor: colors.palette.shadowColor,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 4.5,
    transform: [{ rotate: '45deg' }],
  },

  ToolTipContentContainer: {
    borderRadius: 12,
    backgroundColor: colors.palette.green04,
    shadowColor: colors.palette.shadowColor,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 4.5,
    zIndex: 99,
    padding: 12,
    justifyContent: 'center'
  },

  ToolTipContent: {
    width: '100%',
    alignSelf: 'flex-start',
  },

  TooltipText: {
    fontSize: 12,
    fontFamily: fonts.regular,
    color: colors.palette.white
  } as TextStyle,

  TooltipHeadingText: {
    fontSize: 13,
    fontFamily: fonts.bold
  } as TextStyle,
})
