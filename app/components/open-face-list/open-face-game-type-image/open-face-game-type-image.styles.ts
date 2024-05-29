import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'

const ASPECT_RATIO = 132 / 60
const NORMAL_WIDTH = 132
const NORMAL_HEIGHT = NORMAL_WIDTH / ASPECT_RATIO
const RP_WIDTH = 110
const RP_HEIGHT = RP_WIDTH / ASPECT_RATIO

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({

  OFCTypeImage: {
    width: NORMAL_WIDTH,
    height: NORMAL_HEIGHT,
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center'
  },

  OFCTypeImageSmall: {
    width: RP_WIDTH,
    height: RP_HEIGHT,
    marginLeft: -6,
  },

  ContentItemContainerPoints: {
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
    marginLeft: 10,
  } as ViewStyle,

  ContentValueContainerPoints: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  } as ViewStyle,

  ContentIconPoints: {
    width: 12,
    height: 12,
    marginRight: 4,
  } as ImageStyle,

  ContentValuePoints: {
    fontSize: 15,
    fontFamily: fonts.semibold,
    color: colors.palette.white,
    textShadowColor: colors.palette.black00,
    textShadowOffset: { width: 0, height: 1.5 },
    textShadowRadius: 0,
  } as TextStyle,
})
