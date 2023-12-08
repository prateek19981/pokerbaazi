import { ChatModalType } from '../../poker-modal-chat.props'

export interface ChatModalsProps {
  onClickUserPress: FunctionType
  onClickChatPhrases: FunctionType
  setIsMuteAll: FunctionType
  userList: any[]
}

export interface ChatModalsRef {
  show: (modalType: ChatModalType) => void
  hide: () => void
  toggle: (modalType: ChatModalType) => void
}
