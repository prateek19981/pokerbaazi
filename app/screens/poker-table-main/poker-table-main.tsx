import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { Alert, StatusBar, TouchableOpacity, View, Text } from 'react-native'
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs'
import { useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'
import * as KeepAwake from 'expo-keep-awake'
import { styles } from './poker-table-main.styles'
import { PokerTableMainProps } from './poker-table-main.props'
import { useStores } from '@models'
import { colors, Icon } from '@theme'

import { PokerModalMenu } from '../poker-modal-menu/poker-modal-menu'
import { PokerModalSettings } from '../poker-modal-settings/poker-modal-settings'
import { PokerModalTheme } from '../poker-modal-theme/poker-modal-theme'
import { PokerModalGameTableStats } from '../poker-modal-game-table-stats/poker-modal-game-table-stats'
import { PokerModalChat } from '../poker-modal-chat/poker-modal-chat'
import { PokerModalBuyIn } from '../poker-modal-buy-in/poker-modal-buy-in'
import { PokerModalTopup } from '../poker-modal-topup/poker-modal-topup'
import { PokerModalHandHistory } from '../poker-modal-hand-history/poker-modal-hand-history'
import { PokerModalPlayerDetails } from '../poker-modal-player-details/poker-modal-player-details'
import { PokerModalMiniTourney } from '../poker-modal-mini-tourney/poker-modal-mini-tourney'

import { GameBlocker } from '@components'
import { PokerTableView } from '../poker-table-view/poker-table-view'
import { PokerTableTabs } from './poker-table-tabs'

const Tab = createMaterialTopTabNavigator()

const TABLE_INIT_MESSAGE = 'Initializing game table...'

export const PokerTableMain: React.FunctionComponent<PokerTableMainProps> = observer(props => {

  const store = useStores()
  const navigation = useNavigation()
  const blockerRef = useRef(null)

  useEffect(() => {

    // Stay awake no matter what!
    console.log(Date.now(), 'Calling KeepAwake.activateKeepAwake()')
    KeepAwake.activateKeepAwake()

    ;(async () => {

      // TODO: Should handle situation when user wants to open more tables than available.

      const openTableCount = store.PokerTables.openTables.length
      const openTableIds = (props.route && props.route.params && props.route.params.openTableIds) || []
      const openTablePromise = await Promise.all(openTableIds.map(tableInfo => store.PokerTables.openTable(tableInfo)))

      // Only change activeTable if at least one new table opened.
      // Calling handleOpenTable without this condition would override
      // activeTable restored from MST/AsyncStorage.
      if (openTableCount < store.PokerTables.openTables.length) {
        console.log(Date.now(), 'Detected new table - REDIRECTING (CAUSES RE-RENDER)')
        requestAnimationFrame(() => {
          navigation.navigate(store.PokerTables.activeTable.identifier)
        })
      }

    })()

    return () => {

      // May take a nap if you like...
      console.log(Date.now(), 'Calling KeepAwake.deactivateKeepAwake()')
      KeepAwake.deactivateKeepAwake()

      if (store.PokerTables.activeTable) {
        // TODO: Can we move this to PokerTableView somehow?
        store.PokerTables.activeTable.setShouldQueueEvents(true)
      }
    }

  }, [])

  useEffect(() => {
    const visible = !store.PokerTables.areAllTablesReady
    const duration = !store.PokerTables.hasOpenTables ? 0 : 200
    if (visible) {
      blockerRef.current.show(duration, TABLE_INIT_MESSAGE)
    } else {
      blockerRef.current.hide(200)
    }
  }, [store.PokerTables.areAllTablesReady])

  const handleOpenMenu = () => {
    store.PokerModals.setShowPokerMenu(true)
  }

  const handleOpenStats = () => {
    if (store.PokerTables.activeTable.lobbyId === 1) {
      store.PokerModals.setShowGameStats({ isVisible: true })
    } else {
      store.PokerModals.setShowMiniTourneyLobby(true)
    }
  }

  const handleOpenTable = async (table) => {
    requestAnimationFrame(() => {
      navigation.navigate(table.identifier)
    })
  }

  const handleJoinTable = async () => {

    // Forcefully show blocker screen before similar table tab is rendered
    blockerRef.current.show(200, TABLE_INIT_MESSAGE)

    const table = await store.PokerTables.joinTable()

    if (table) {
      requestAnimationFrame(() => {
        navigation.navigate(table.identifier)
      })
    } else {
      Alert.alert('Information', 'No similar table found!', [{ onPress: () => blockerRef.current.hide(200) }])
    }
  }

  const onActiveScreenChange = (activeScreens: number[]) => {
    store.PokerTables.openTables.forEach((table, index) => {
      table.setShouldQueueEvents(!activeScreens.includes(index))
    })
  }

  // console.log('RENDER TABLES: ', store.PokerTables.openTables.map(table => table.identifier).join(', '))
  console.log(Date.now(), 'Render tables: ', store.PokerTables.openTables.length)

  return (
    <View style={styles.Container}>

      <StatusBar hidden={true} />

      <GameBlocker ref={blockerRef} />

      <TouchableOpacity style={styles.TableTopMenuButtonMenu} onPress={() => handleOpenMenu()}>
        <Icon name={'table-menu'} size={26} color={colors.palette.whiteFF} />
      </TouchableOpacity>

      <TouchableOpacity style={styles.TableTopMenuButtonStat} onPress={() => handleOpenStats()}>
        <Icon name={'table-stats'} size={26} color={colors.palette.whiteFF} />
      </TouchableOpacity>

      {store.PokerTables.hasOpenTables && (
        <>

          {console.log(Date.now(), 'Rendering tables/modals')}

          <Tab.Navigator
            lazy={false}
            backBehavior={'none'}
            sceneContainerStyle={{ backgroundColor: colors.palette.black1A }}
            // Commenting this out, since while at least one table is loading,
            // our TabNavigator is behind the blocker screen. Eliminates re-render.
            // swipeEnabled={store.PokerTables.areAllTablesReady}
            tabBar={props => (
              <PokerTableTabs {...props}
                handleOpenTable={handleOpenTable}
                handleJoinSimilarTable={handleJoinTable}
                onActiveScreenChange={onActiveScreenChange}
              />
            )}
          >
            {store.PokerTables.openTables.map((table, index) => (
              <Tab.Screen key={table.identifier} name={table.identifier}>
                {() => <PokerTableView table={table} />}
              </Tab.Screen>
            ))}
          </Tab.Navigator>

          {/* Can we only render modals AFTER showing blocker? */}

          <PokerModalMenu />{/* 135ms */}
          <PokerModalBuyIn />{/* 135ms + 30ms */}
          <PokerModalGameTableStats />{/* 135ms + 0ms */}
          <PokerModalSettings />{/* 135ms + 50ms */}
          <PokerModalTheme />{/* 135ms + 15ms */}
          <PokerModalTopup />{/* 135ms + 30ms */}
          <PokerModalChat/>{/* 135ms + 30ms */}
          <PokerModalHandHistory />{/* 135ms + 10ms */}
          <PokerModalPlayerDetails />{/* 135ms + 1965ms */}

        </>
      )}
    </View>
  )
})
