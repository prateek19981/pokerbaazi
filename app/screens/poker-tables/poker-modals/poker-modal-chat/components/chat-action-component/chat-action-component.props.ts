import { ReplyInfoInterface } from '../../poker-modal-chat.props'

export interface ChatActionComponentProps {
  newGameEngine: boolean
  userListLength: number
  toggleActionSheet: FunctionType
  toggleUserSheet: FunctionType
  closeAllSheets: FunctionType
  onSendPress: FunctionType
  initialInputText: string
  initialInputFocused: boolean
}

export interface ChatActionComponentRef {
  expandInputAnim: (animate: boolean) => void
  scaleDownInputAnim: () => void
  setReplyInfo: (data: ReplyInfoInterface | null) => void
  getReplyInfo: () => ReplyInfoInterface
  setInputText: (text: string, shouldFocus?: boolean) => void
  getInputText: () => ObjectType
  focus: () => void
}
