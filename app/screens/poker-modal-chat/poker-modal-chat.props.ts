export interface PokerModalChatProps {
  onHide: () => void,
  getData: () => void,
  onSendPress: (msg: string) => Promise<void>
  chatHistory: any
  renderContent: boolean
}
