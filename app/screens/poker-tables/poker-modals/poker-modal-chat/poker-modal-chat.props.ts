import { SharedComponentsRef } from '../../poker-table-main/import/use-game-shared-components'

export interface PokerModalChatComponentProps {
  onHide: () => void
  onSendPress: (data: ObjectType) => Promise<void>
  chatHistory: any
  renderContent: boolean
  users: any
  isChatBlocked: boolean
}

export interface PokerModalChatProps {
  componentsRef: SharedComponentsRef
}

export const InitialChatData = {
  loaded: false,
  chatMessages: [],
  users: [],
  isChatBlocked: false,
  replyData: null as ReplyBoxData,
  inputText: '',
  isInputFocused: false
}

export type ReplyBoxData = {
  username: string
  message: string
} | null | undefined

export const InitialReplyBoxData: ReplyBoxData = {
  username: '',
  message: ''
}

export interface ReplyInfoInterface {
  replyUsername: string,
  replyMessage: string,
  replyMessageType: string
}

export const InitialReplyInfoData: ReplyInfoInterface = {
  replyUsername: '',
  replyMessage: '',
  replyMessageType: '',
}

export enum MESSAGE_TYPE {
  TEXT,
  AUDIO,
  EMOJI
}

export const CHAT_OPTION_ITEM_HEIGHT = 50

export const getChatOptionItemLayout = (data, index) => {
  return { length: CHAT_OPTION_ITEM_HEIGHT, offset: CHAT_OPTION_ITEM_HEIGHT * index, index }
}

export enum ChatModalType {
  PHRASES,
  OPTIONS,
  USERS,
}
