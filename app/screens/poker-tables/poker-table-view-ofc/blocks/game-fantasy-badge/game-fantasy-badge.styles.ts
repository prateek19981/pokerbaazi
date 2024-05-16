import { StyleSheet } from 'react-native'
import { Device } from '@baazi-games/rn-utils-device'

const FantasyBadgeRatio = 760 / 172
const FantasyBadgeWidth = 180 * Device.tableScale
const FantasyBadgeHeight = FantasyBadgeWidth / FantasyBadgeRatio
const FantasyBadgeSmallWidth = 130 * Device.tableScale
const FantasyBadgeSmallHeight = FantasyBadgeSmallWidth / FantasyBadgeRatio

export const styles = StyleSheet.create({

  FantasyBadgeImage: {
    position: 'absolute',
    justifyContent: 'center',
    width: FantasyBadgeWidth,
    height: FantasyBadgeHeight,
    zIndex: 20,
  },

  FantasyBadgeImageSmall: {
    width: FantasyBadgeSmallWidth,
    height: FantasyBadgeSmallHeight,
  },

})
