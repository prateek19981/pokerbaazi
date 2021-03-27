import React, { useCallback, useEffect, useImperativeHandle, useRef } from 'react'
import { Animated, TextInput, View } from 'react-native'

import { TableTabsProps } from './table-tabs.props'
import { styles } from './table-tabs.styles'
import { observer } from 'mobx-react-lite'
import { useStores } from '@models'
import { Tabs } from '../tabs/tabs'
import { TabsRef } from '../tabs/tabs.props'

export const TableTabs: React.FunctionComponent<TableTabsProps> = observer((props: TableTabsProps, ref) => {
  const { state, descriptors, navigation, position, handleOpenTable, handleJoinSimilarTable, onActiveScreenChange, maximumTabs = 3, tabAnimationDuration = 200 } = props
  const store = useStores()

  const openTables = store.PokerTables.openTables.filter(table => !table.exitInProgress)

  const tabsRef = useRef<TabsRef>(null)
  const screensCount = useRef({ current: 0, prev: 0 }).current
  const tabTimersRef = new Array(maximumTabs).fill(0).map((_, i) => (useRef<TextInput>(null)))
  const onTabPress = useRef((index) => { handleOpenTable && handleOpenTable(store.PokerTables.openTables[index]) }).current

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
      tabsRef.current.setHighlight(store.PokerTables.getNextActiveTableIndex())
    }
    screensCount.prev = screensCount.current
  }, [openTables.length])

  useEffect(() => {
    if (store.PokerTables.isJoinSimilarInProgress) {
      tabsRef.current.toggleJoinSimilarHighlight(1)
    } else {
      tabsRef.current.toggleJoinSimilarHighlight(0)
    }
  }, [store.PokerTables.isJoinSimilarInProgress])

  // useEffect(() => {
  //   const activeIndex = store.PokerTables.openTables.findIndex(table => table === store.PokerTables.activeTable)
  //   if (activeIndex >= 0) {
  //     console.log('useEffect', new Date().getMilliseconds())
  //     tabsRef.current.setHighlight(activeIndex)
  //   }
  // }, [store.PokerTables.activeTable])

  const showTabCards = useRef((tableIndex: number, tableTabCards: string[]) => {
    tabsRef.current.showCards(tableIndex, tableTabCards, 75)
  }).current

  const hideTabCards = useRef((tableIndex: number) => {
    tabsRef.current.hideCards(tableIndex, 75)
  }).current

  const toggleTabTimer = useRef((tableIndex: number, showTimer: boolean, time: number) => {
    tabsRef.current.toggleTurnTimer(tableIndex, showTimer ? 1 : 0, time)
  }).current

  useImperativeHandle(ref, () => ({
    showTabCards,
    hideTabCards,
    toggleTabTimer,
    setTabTimer: tabsRef.current.setTabTimer,
    setHighlight: tabsRef.current.setHighlight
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
      />
    </View>
  )
}, { forwardRef: true })
