import React, { forwardRef, useEffect, useImperativeHandle, useRef } from 'react'
import { View } from 'react-native'
import { observer } from 'mobx-react-lite'

import { useStores } from '@models'
import { MAX_OPEN_TABLES } from '@constants'

import { Tabs } from '../tabs'

import { TableTabsProps } from './table-tabs.props'
import { styles } from './table-tabs.styles'

export const TableTabs: React.FunctionComponent<TableTabsProps> = observer(forwardRef((props: TableTabsProps, ref) => {
  const { position, animationType, handleOpenTable, handleJoinSimilarTable, onActiveScreenChange, maximumTabs = MAX_OPEN_TABLES, ...rest } = props
  const store = useStores()

  const openTables = store.PokerTables.openTables

  const tabsRef = useRef<any>(null)
  const onTabPress = useRef((index) => { handleOpenTable && index < store.PokerTables.openTables.length && handleOpenTable(store.PokerTables.openTables[index]) }).current

  useEffect(() => {
    const newScreensCount = openTables.length
    const currentScreensCount = tabsRef.current?.getCurrentTabsCount()

    openTables.forEach((table, index) => {
      if (table) {
        tabsRef.current.setGameId(index, table.gameId, table?.lobbyId && table?.lobbyId === 11)
      }
    })

    if (newScreensCount > currentScreensCount) {
      for (let index = currentScreensCount; index < newScreensCount; index++) {
        if (newScreensCount - currentScreensCount > 1) {
          tabsRef.current.insertTab(0)
        } else {
          tabsRef.current.insertTab()
        }
      }
    } else if (newScreensCount < currentScreensCount) {
      tabsRef.current.removeTab(newScreensCount)
    }

  }, [openTables.length])

  useEffect(() => {
    if (store.PokerTables.isJoinSimilarInProgress) {
      tabsRef.current.toggleJoinSimilarHighlight(1)
    } else {
      tabsRef.current.toggleJoinSimilarHighlight(0)
    }
  }, [store.PokerTables.isJoinSimilarInProgress])

  const showTabCards = useRef((tableIndex: number, tableTabCards: string[], duration?: number) => {
    tabsRef.current.showCards(tableIndex, tableTabCards, duration)
  }).current

  const hideTabCards = useRef((tableIndex: number, duration?: number) => {
    tabsRef.current.hideCards(tableIndex, duration)
  }).current

  const toggleTabTimer = useRef((tableIndex: number, showTimer: boolean, duration?: number) => {
    tabsRef.current.toggleTurnTimer(tableIndex, showTimer ? 1 : 0, duration)
  }).current

  const updateTotalPotAmount = useRef((tableIndex: number, totalPotAmount: number, hidePot?: boolean) => {
    tabsRef.current.updateTotalPotAmount(tableIndex, totalPotAmount, hidePot)
  }).current

  useImperativeHandle(ref, () => ({
    showTabCards,
    hideTabCards,
    toggleTabTimer,
    onTabPress,
    setTabTimer: tabsRef.current.setTabTimer,
    updateGameId: tabsRef.current.setGameId,
    updateTotalPotAmount,
  }))

  return (
    <View style={styles.TableTabs}>
      <Tabs
        ref={tabsRef}
        maximumTabs={maximumTabs}
        onTabPress={onTabPress}
        onJoinSimilarPress={handleJoinSimilarTable}
        openTables={openTables}
        position={position}
        onActiveScreenChange={onActiveScreenChange}
        animationType={animationType}
        {...rest}
      />
    </View>
  )
}))
