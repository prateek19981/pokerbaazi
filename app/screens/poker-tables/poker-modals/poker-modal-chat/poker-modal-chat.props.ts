import { SharedComponentsRef } from '../../poker-table-main/import/use-game-shared-components'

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

export enum MESSAGE_TYPE {
  TEXT,
  AUDIO,
  EMOJI
}

export const CHAT_OPTION_ITEM_HEIGHT = 50

export const getChatOptionItemLayout = (_: any, index: number) => {
  return { length: CHAT_OPTION_ITEM_HEIGHT, offset: CHAT_OPTION_ITEM_HEIGHT * index, index }
}
