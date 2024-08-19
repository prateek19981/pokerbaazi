import { StyleSheet } from 'react-native'
import { Z_INDEX_BLOCKS } from '../../../../poker-table-view.config.ts'
import { CHIP_SIZE } from '../../../block-bank-chips/block-bank-chips.style.ts'

export const styles = StyleSheet.create({
  ReturnChip: {
    position: 'absolute',
    height: CHIP_SIZE,
    width: CHIP_SIZE,
    zIndex: Z_INDEX_BLOCKS.RETURN_CHIPS
  }
})
