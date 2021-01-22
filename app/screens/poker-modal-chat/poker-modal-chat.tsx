import React, { FunctionComponent as Component, useCallback, useEffect, useRef, useState } from 'react'
import { observer } from 'mobx-react-lite'
import { useStores } from '@models'
import { PokerModalChatComponent } from './poker-modal-chat-component'
import { Keyboard } from 'react-native'
import { useGameState } from '../poker-table-main/poker-table-main-state'

export const PokerModalChat: Component = observer(() => {
  const store = useStores()
  const chatModalRef = useRef(null)
  const table = store.PokerTables.activeTable
  const isVisible = store.PokerTables.showChatDrawer.isVisible
  const { id } = table || { id: 0 }

  const tableIndex = store.PokerTables.openTables.findIndex(pokerTable => pokerTable === table)
  const gameState = useGameState(tableIndex)

  const [list, setList] = useState(gameState.state?.chatMessages)

  const onModalHide = useCallback(() => { store.PokerTables.setShowChatSidebar(false) }, [])

  useEffect(() => {
    if (chatModalRef.current)
      isVisible ? chatModalRef.current.show() : chatModalRef.current.hide()
  }, [isVisible])

  const onSendPress = useCallback(async msg => {
    if (msg !== '') {
      const data = await table.c.sendChatMessage(msg)
      setList([...list, data.chatMessage])
    }
    Keyboard.dismiss()
  }, [table, list])

  return (
    <PokerModalChatComponent
      ref={chatModalRef}
      onModalHide={onModalHide}
      chatHistory={list}
      tableId={id}
      onSendPress={onSendPress}
    />
  )
})
