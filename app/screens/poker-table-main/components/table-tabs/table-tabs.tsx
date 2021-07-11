import React, { useEffect, useImperativeHandle, useRef } from 'react'
import { View } from 'react-native'
import { observer } from 'mobx-react-lite'

import { useStores } from '@models'

import { Tabs } from '../tabs/tabs'
import { TableTabsProps } from './table-tabs.props'
import { TabsRef } from '../tabs/tabs.props'
import { styles } from './table-tabs.styles'

export const TableTabs: React.FunctionComponent<TableTabsProps> = observer((props: TableTabsProps, ref) => {
  const { position, handleOpenTable, handleJoinSimilarTable, onActiveScreenChange, maximumTabs = 3, updateIndex, absolutePosition } = props
  const store = useStores()

  const openTables = store.PokerTables.openTables.filter(table => !table.exitInProgress)

  const tabsRef = useRef<TabsRef>(null)
  const screensCount = useRef({ current: 0, prev: 0 }).current
  const onTabPress = useRef((index) => { handleOpenTable && index < store.PokerTables.openTables.length && handleOpenTable(store.PokerTables.openTables[index]) }).current

  const onJoinSimilarPress = useRef(() => { handleJoinSimilarTable && handleJoinSimilarTable() }).current

  useEffect(() => {
    screensCount.current = openTables.length
    openTables.forEach((table, index) => { tabsRef.current.setGameId(index, table.gameId) })

    if (screensCount.current > screensCount.prev) {
      for (let index = screensCount.prev; index < screensCount.current; index++) {
        tabsRef.current.insertButton()
      }
    } else if (screensCount.current < screensCount.prev) {
      if (store.PokerTables.isTableExitInProgress) {
        tabsRef.current.removeButton(screensCount.current, 0)
      } else {
        tabsRef.current.removeButton(screensCount.current)
      }
    }

    const nextActiveTableIndex = store.PokerTables.getNextActiveTableIndex()
    tabsRef.current.setTabHighlight(nextActiveTableIndex) // This will be executed for iOS only
    screensCount.prev = screensCount.current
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

  useImperativeHandle(ref, () => ({
    showTabCards,
    hideTabCards,
    toggleTabTimer,
    setTabTimer: tabsRef.current.setTabTimer
  }))

  return (
    <View style={styles.TableTabs}>
      <Tabs
        ref={tabsRef}
        maximumTabs={maximumTabs}
        onTabPress={onTabPress}
        onJoinSimilarPress={onJoinSimilarPress}
        onActiveScreenChange={onActiveScreenChange}
        openTables={openTables}
        position={position}
        absolutePosition={absolutePosition}
        updateIndex={updateIndex}
      />
    </View>
  )
}, { forwardRef: true })
