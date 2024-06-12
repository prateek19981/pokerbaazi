import { StyleSheet, ViewStyle } from 'react-native'
import { Device } from '@baazi-games/rn-utils-device'
import { colors } from '@theme'

const FantasyBadgeRatio = 412 / 72
const FantasyBadgeCharRatio = 68 / 72

export const FantasyContainerWidth = 240 * Device.tableScale
export const FantasyContainerSmallWidth = 130 * Device.tableScale
export const FantasyContainerHeight = 40 * Device.tableScale
export const FantasyContainerSmallHeight = 27 * Device.tableScale

const FantasyBadgeHeight = 24 * Device.tableScale
const FantasyBadgeWidth = FantasyBadgeHeight * FantasyBadgeRatio

const FantasyBadgeSmallHeight = 13 * Device.tableScale
const FantasyBadgeSmallWidth = FantasyBadgeSmallHeight * FantasyBadgeRatio

const FantasyBadgeCharWidth = FantasyBadgeHeight * FantasyBadgeCharRatio
const FantasyBadgeCharSmallWidth = FantasyBadgeSmallHeight * FantasyBadgeCharRatio

export const LinearColors = [colors.palette.transparent, colors.palette.black35, colors.palette.black75, colors.palette.black35, colors.palette.transparent]

export const styles = StyleSheet.create({

  FantasyBadgeContainer: {
    position: 'absolute',
    alignItems: 'center',
    justifyContent: 'center',
    width: FantasyContainerWidth,
    height: FantasyContainerHeight,
  } as ViewStyle,

  FantasyBadgeContainerSmall: {
    width: FantasyContainerSmallWidth,
    height: FantasyContainerSmallHeight,
  } as ViewStyle,

  FantasyBadgeInnerContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
  } as ViewStyle,

  FantasyBadgeImage: {
    width: FantasyBadgeWidth,
    height: FantasyBadgeHeight,
    zIndex: 20,
  },

  FantasyBadgeImageSmall: {
    width: FantasyBadgeSmallWidth,
    height: FantasyBadgeSmallHeight,
  },

  FantasyBadgeCharContainer: {
    flexDirection: 'row',
    marginLeft: 4 * Device.tableScale,
  } as ViewStyle,

  FantasyBadgeChar: {
    width: FantasyBadgeCharWidth,
    height: FantasyBadgeHeight,
    marginLeft: -4 * Device.tableScale
  },

  FantasyBadgeCharSmall: {
    width: FantasyBadgeCharSmallWidth,
    height: FantasyBadgeSmallHeight,
    marginLeft: -2 * Device.tableScale
  },

})
