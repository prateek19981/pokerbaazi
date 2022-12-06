import { SharedComponentsRef } from '../../poker-table-main/import/use-game-shared-components'

export interface PokerModalChatComponentProps {
  onHide: () => void
  onShow: () => void
  onSendPress: (data: ObjectType) => Promise<void>
  chatHistory: any
  renderContent: boolean
  users: any
}

export interface PokerModalChatProps {
  componentsRef: SharedComponentsRef
}
