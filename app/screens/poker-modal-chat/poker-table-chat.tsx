import React, { FunctionComponent as Component, useCallback, useEffect, useRef } from 'react'
import { observer } from 'mobx-react-lite'
import { useStores } from '@models'
import { PokerTableChatModal } from './poker-table-chat-modal'

export const PokerGameTableChat: Component = observer(() => {
  const store = useStores()
  const gameChatModalRef = useRef(null)
  const table = store.PokerTables.getActiveTable()
  const onBackdropPress = useCallback(() => {
    store.PokerModals.setShowChatDrawer(false)
  }, [])

  const onModalHide = useCallback(() => {
    store.PokerModals.setShowChatDrawer(false)
  }, [])

  useEffect(() => {
    (async () => {
      if (store.PokerModals.showChatDrawer) {
        gameChatModalRef.current && gameChatModalRef.current.show()
      } else {
        gameChatModalRef.current && gameChatModalRef.current.hide()
      }
    })()
  }, [store.PokerModals.showChatDrawer])

  // useEffect(() => {
  // }, [table.chatMessageDetails.length])

  // console.log('Chat messages', chatMessageDetails)

  return (
    <PokerTableChatModal
      ref = {gameChatModalRef}
      onBackdropPress={onBackdropPress}
      onModalHide={onModalHide}
      chatMessageDetails={table.chatMessageDetails}
    />
  )

})
