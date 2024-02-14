import { Device } from '@utils'
import { Z_INDEX_MODALS } from '../../../../poker-table-view/poker-table-view.config'
import { ImageStyle, StyleSheet } from 'react-native'

export const tourneyRankStyles = StyleSheet.create({

  TourneyRank: {
    height: 0.18 * Device.screenHeight,
    width: '100%',
    position: 'absolute',
    zIndex: Z_INDEX_MODALS.COMMON_MODAL,
    top: 0.04 * Device.screenHeight,
  } as ImageStyle,

})
