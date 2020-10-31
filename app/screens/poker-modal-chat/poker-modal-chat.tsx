import React, { FunctionComponent as Component, useCallback, useEffect, useRef } from 'react'
import { observer } from 'mobx-react-lite'
import { useStores } from '@models'
import { PokerModalChatComponent } from './poker-modal-chat-component'

export const PokerModalChat: Component = observer(() => {
  const store = useStores()
  const chatModalRef = useRef(null)
  const table = store.PokerTables.getActiveTable()

  const onModalHide = useCallback(() => {
    store.PokerModals.setShowChatDrawer(false)
  }, [])

  useEffect(() => {
    if (chatModalRef.current)
      store.PokerModals.showChatDrawer ? chatModalRef.current.show() : chatModalRef.current.hide()
  }, [store.PokerModals.showChatDrawer])

  return (
    <PokerModalChatComponent
      ref={chatModalRef}
      onModalHide={onModalHide}
      table={table}
      chatMessageDetails={table && table.chatMessageDetails.slice()}
    />
  )
})
