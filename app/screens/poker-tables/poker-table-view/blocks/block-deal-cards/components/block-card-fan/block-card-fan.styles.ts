import { StyleSheet } from 'react-native'
import { Z_INDEX_BLOCKS } from '../../../../poker-table-view.config'

export const styles = StyleSheet.create({
  CardFan: {
    width: 40,
    height: 29,
    zIndex: Z_INDEX_BLOCKS.DEAL_CARDS,
  },
})
