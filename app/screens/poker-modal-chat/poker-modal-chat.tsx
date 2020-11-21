import React, { FunctionComponent as Component, useCallback, useEffect, useRef } from 'react'
import { observer } from 'mobx-react-lite'
import { useStores } from '@models'
import { PokerModalChatComponent } from './poker-modal-chat-component'
import { Keyboard } from 'react-native'

export const PokerModalChat: Component = observer(() => {
  const store = useStores()
  const chatModalRef = useRef(null)
  const table = store.PokerTables.getActiveTable()
  const isVisible = store.PokerTables.showChatDrawer.isVisible
  const { id, chatHistory } = table || { id: 0, chatHistory: [] }
  const onModalHide = useCallback(() => { store.PokerTables.setShowChatSidebar(false) }, [])

  useEffect(() => {
    if (chatModalRef.current)
      isVisible ? chatModalRef.current.show() : chatModalRef.current.hide()
  }, [isVisible])

  const onSendPress = useCallback(async msg => {
    if (msg !== '') await table.sendChatMessage(msg)
    Keyboard.dismiss()
  }, [table])

  return (
    <PokerModalChatComponent
      ref={chatModalRef}
      onModalHide={onModalHide}
      chatHistory={chatHistory}
      tableId={id}
      onSendPress={onSendPress}
    />
  )
})
