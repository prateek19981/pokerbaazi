import React, { FunctionComponent as Component, useCallback, useEffect, useRef } from 'react'
import { observer } from 'mobx-react-lite'
import { useStores } from '@models'
import { PokerModalChatComponent } from './poker-modal-chat-component'
import { Keyboard } from 'react-native'

export const PokerModalChat: Component = observer(() => {
  const store = useStores()
  const chatModalRef = useRef(null)
  const table = store.PokerTables.getActiveTable()

  const { chatMessageDetails = [], identifier } = table || {}

  const onModalHide = useCallback(() => {
    store.PokerModals.setShowChatSidebar(false)
  }, [])

  useEffect(() => {
    if (chatModalRef.current)
      store.PokerModals.showChatDrawer ? chatModalRef.current.show() : chatModalRef.current.hide()
  }, [store.PokerModals.showChatDrawer])

  const onSendPress = useCallback(text => {
    if (text !== '') table.c.sendChatMessage(text)
    Keyboard.dismiss()
  }, [table])

  return (
    <PokerModalChatComponent
      ref={chatModalRef}
      onModalHide={onModalHide}
      chatMessageDetails={[...chatMessageDetails]}
      tableId={identifier}
      onSendPress={onSendPress}
    />
  )
})
