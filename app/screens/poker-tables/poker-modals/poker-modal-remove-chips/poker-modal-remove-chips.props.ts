import { SharedComponentsRef } from '../../poker-table-main/import/use-game-shared-components'

export interface RemoveChipsModalProps {
  removeChipsData: any
  onModalHide: () => void
  onPress: (enableAutoBuyout: boolean, maxChips: number) => void
}

export interface PokerModalRemoveChipsProps {
  componentsRef: SharedComponentsRef
}
