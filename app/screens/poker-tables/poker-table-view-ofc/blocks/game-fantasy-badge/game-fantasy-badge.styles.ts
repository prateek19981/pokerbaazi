import { StyleSheet } from 'react-native'
import { Device } from '@utils'
import { fonts } from '@theme'

export const FANTASY_GRADIENT_COLORS = ['#FFFFFF', '#FFF1AA', '#F0D77E', '#AD7F06']

export const styles = StyleSheet.create({

  BadgeContainer: {
    position: 'absolute',
    justifyContent: 'center',
  },

  Fantasy: {
    fontFamily: fonts.bold,
    letterSpacing: 1,
  },

  FoulSmall: {
    position: 'absolute',
    alignSelf: 'center',
    height: 28 * Device.tableScale,
    width: 170 * Device.tableScale,
  },

  FoulBig: {
    position: 'absolute',
    alignSelf: 'center',
    height: 40 * Device.tableScale,
    width: 250 * Device.tableScale,
  },

  FontSizeBig: {
    fontSize: 30
  },

  FontSizeSmall: {
    fontSize: 23
  }

})
