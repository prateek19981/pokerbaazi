import React, { FunctionComponent as Component, useEffect, useImperativeHandle, useRef } from 'react'
import { observer } from 'mobx-react-lite'
import { useStores } from '@models'
import { PokerTableChatModal } from './poker-table-chat-modal'

// @ts-ignore
export const PokerGameTableChat: Component = observer(() => {

  const store = useStores()
  const table = store.PokerTables.getActiveTable()
  const gameChatModalRef = useRef(null)
  const chatMessageDetails = table ? table.chatMessageDetails : []
  const onBackdropPress = () => {
    store.PokerModals.setShowChatDrawer(false)
  }
  const onModalHide = () => {
    store.PokerModals.setShowChatDrawer(false)

  }
  const onTextSubmitted = (text) => {

    if (text !== '')
      table.sendChatMessage(text)
  }

  useEffect(() => {
    (async () => {
      if (table && store.PokerModals.showChatDrawer) {

        gameChatModalRef.current && gameChatModalRef.current.show()

      } else {
        gameChatModalRef.current && gameChatModalRef.current.hide()

      }
    })()
  }, [table, store.PokerModals.showChatDrawer])

  // console.log('parnet console', table && table.chatMessageDetails.length)
  return (
    <PokerTableChatModal
      ref = {gameChatModalRef}
      onTextSubmitted = {onTextSubmitted}
      chatMessageDetails={chatMessageDetails}
      isVisible={!!store.PokerModals.showChatDrawer}
      onBackdropPress={onBackdropPress}
      onModalHide={onModalHide}
    />
  )

})
