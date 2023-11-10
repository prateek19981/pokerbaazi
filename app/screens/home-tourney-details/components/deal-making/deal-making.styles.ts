import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { ARROW_SIZE } from '../details/details.styles'
import { fonts } from '@theme'

export const DEAL_TOOLTIP_WIDTH = 200
export const DEAL_TOOLTIP_HEIGHT = 110

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({

  DealBadgeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-start',
    alignContent: 'center',
  } as ViewStyle,

  Content: {
    flexDirection: 'row',
    height: 32,
    alignItems: 'center',
    justifyContent: 'flex-start',
    paddingHorizontal: 10,
    width: '100%',
  } as ViewStyle,

  DealBadgeImage: {
    height: 20,
    width: 30,
  } as ImageStyle,

  DealBadgeText: {
    marginLeft: 6,
    fontSize: 11,
    textAlign: 'left',
    color: colors.palette.white,
    fontFamily: fonts.medium
  } as TextStyle,

  ToolTipContainer: {
    position: 'absolute',
  },

  ToolTipContentContainer: {
    borderRadius: 12,
    backgroundColor: colors.palette.green04,
    zIndex: 99,
    padding: 12,
    justifyContent: 'center',
    alignContent: 'center',
    alignItems: 'center',
    paddingTop: ARROW_SIZE,
  },

  ToolTipContent: {
    width: '100%',
    alignSelf: 'flex-start',
  },

  ToolTipArrow: {
    top: ARROW_SIZE / 2,
    left: 12,
    height: ARROW_SIZE,
    width: ARROW_SIZE,
    backgroundColor: colors.palette.green04,
    borderLeftColor: colors.palette.transparent,
    borderRightColor: colors.palette.transparent,
    borderBottomColor: colors.palette.white,
    transform: [{ rotate: '45deg' }],
  },

  DealBadgeTooltipText: {
    fontSize: 11,
    lineHeight: 16,
    textAlign: 'left',
    color: colors.palette.white,
    fontFamily: fonts.medium
  } as TextStyle,
})
