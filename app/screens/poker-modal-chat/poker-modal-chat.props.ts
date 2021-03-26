import { SharedComponentsRef } from '../poker-table-main/import/use-game-shared-components'

export interface PokerModalChatComponentProps {
  onHide: () => void,
  onSendPress: (msg: string) => Promise<void>
  chatHistory: any
  renderContent: boolean
}

export interface PokerModalChatProps {
  componentsRef: SharedComponentsRef
}
