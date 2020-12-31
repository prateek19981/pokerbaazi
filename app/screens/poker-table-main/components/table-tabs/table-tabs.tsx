import React, { useCallback, useEffect, useRef } from 'react'
import { View } from 'react-native'

import { TableTabsProps } from './table-tabs.props'
import { styles } from './table-tabs.styles'
import { observer } from 'mobx-react-lite'
import { useStores } from '@models'
import { Tabs } from '../tabs/tabs'
import {
  abs,
  add,
  call,
  cond, debug,
  divide, Easing,
  floor,
  lessThan,
  neq,
  round,
  set,
  sub, timing,
  useCode,
  Value,
} from 'react-native-reanimated'

export const TableTabs: React.FunctionComponent<TableTabsProps> = observer(props => {
  const { state, navigation, position, handleOpenTable, handleJoinSimilarTable, onActiveScreenChange, maximumTabs = 3, tabAnimationDuration = 200 } = props
  const store = useStores()

  const currentTheme = store.PokerTables.pokerTableSettings.currentTheme

  const tabsRef = useRef(null)
  const tableTabTimers = store.PokerTables.openTables.map(table => table.tableTabTimer)
  const tableTabCards = store.PokerTables.openTables.map(table => table.tableTabCards)
  const openTables = store.PokerTables.openTables.filter(table => !table.exitInProgress)

  const screensCount = useRef({ current: 0, prev: 0 }).current

  const onTabPress = useCallback((index) => {
    handleOpenTable && handleOpenTable(store.PokerTables.openTables[index])
  }, [])

  const onJoinSimilarPress = useCallback(() => {
    handleJoinSimilarTable && handleJoinSimilarTable()
  }, [])

  useEffect(() => {
    screensCount.current = store.PokerTables.openTables.length
    if (screensCount.current > screensCount.prev) {
      for (let index = screensCount.prev; index < screensCount.current; index++) {
        tabsRef.current.insertButton()
      }
    }
    screensCount.prev = screensCount.current
  }, [store.PokerTables.openTables.length])

  useEffect(() => {
    if (store.PokerTables.isTableExitInProgress) {
      tabsRef.current.removeButton(screensCount.current - 1, 0)
      tabsRef.current.setHighlight(store.PokerTables.getNextActiveTableIndex())
    }
  }, [store.PokerTables.isTableExitInProgress])

  useEffect(() => {
    if (store.PokerTables.isJoinSimilarInProgress) {
      tabsRef.current.showJoinSimilarHighlight()
    } else {
      tabsRef.current.hideJoinSimilarHighlight()
    }
  }, [store.PokerTables.isJoinSimilarInProgress])

  useEffect(() => {
    const activeIndex = store.PokerTables.openTables.findIndex(table => table === store.PokerTables.activeTable)
    if (activeIndex >= 0) {
      tabsRef.current.setHighlight(activeIndex)
    }
  }, [store.PokerTables.activeTable])

  useEffect(() => {
    tableTabCards.forEach((cards, index) => {
      if (cards) {
        tabsRef.current.showCards(index, cards, currentTheme.frontCardType, 75)
      } else {
        tabsRef.current.hideCards(index, 75)
      }
    })
  }, [tableTabCards, currentTheme])

  useEffect(() => {
    tableTabTimers.forEach((timer, index) => {
      if (timer) {
        tabsRef.current.showTurnIndicator(index)
      } else {
        tabsRef.current.hideTurnIndicator(index)
      }
    })
  }, [tableTabTimers])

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
})
