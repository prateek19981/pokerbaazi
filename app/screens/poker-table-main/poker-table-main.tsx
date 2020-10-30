import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { Alert, StatusBar, TouchableOpacity, View } from 'react-native'
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs'
import { useStores } from '@models'
import { useNavigation } from '@react-navigation/native'
import { useKeepAwake } from 'expo-keep-awake'
import { styles } from './poker-table-main.styles'
import { PokerTableMainProps } from './poker-table-main.props'
import { colors, Icon } from '@theme'
import { observer } from 'mobx-react-lite'

import { TableBlocker } from '@components'

import { PokerTableView } from './../poker-table-view/poker-table-view'
import { PokerTableTabs } from './poker-table-tabs'
import { PokerTableModals } from './poker-table-modals'

const Tab = createMaterialTopTabNavigator()

const TABLE_INIT_MESSAGE = 'Initializing game table...'

export const PokerTableMain: React.FunctionComponent<PokerTableMainProps> = observer(props => {

  const store = useStores()
  const navigation = useNavigation()
  const blockerRef = useRef(null)

  const handleOpenDrawer = () => {
    store.PokerModals.setShowPokerDrawer(true)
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

    // Forcefully show blocker screen before similar table tab is shown
    blockerRef.current.show(200, TABLE_INIT_MESSAGE)

    const table = await store.PokerTables.joinTable()

    if (table) {
      requestAnimationFrame(() => {
        navigation.navigate(table.identifier)
      })
    } else {
      Alert.alert('Information', 'No similar table found!')
    }
  }

  const onActiveScreenChange = (activeScreens: number[]) => {
    store.PokerTables.openTables.forEach((table, index) => {
      table.setShouldQueueEvents(!activeScreens.includes(index))
    })
  }

  useKeepAwake()

  useEffect(() => {
    (async () => {

      // TODO: Should handle situation when user wants to open more tables than available.

      const openTableCount = store.PokerTables.openTables.length
      const openTableIds = (props.route && props.route.params && props.route.params.openTableIds) || []
      const openTablePromise = await Promise.all(openTableIds.map(tableInfo => store.PokerTables.openTable(tableInfo)))

      // Only change activeTable if at least one new table opened.
      // Calling handleOpenTable without this condition would override
      // activeTable restored from MST/AsyncStorage.
      if (openTableCount < store.PokerTables.openTables.length) {
        handleOpenTable(store.PokerTables.activeTable)
      }

    })()
    return () => {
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
      blockerRef.current.hide(duration)
    }
  }, [store.PokerTables.areAllTablesReady])

  return (
    <View style={styles.Container}>

      <StatusBar hidden={true} />

      <TableBlocker ref={blockerRef} />

      <TouchableOpacity style={styles.TableTopMenuButtonMenu} onPress={() => handleOpenDrawer()}>
        <Icon name={'table-menu'} size={26} color={colors.palette.whiteFF} />
      </TouchableOpacity>

      <TouchableOpacity style={styles.TableTopMenuButtonStat} onPress={() => handleOpenStats()}>
        <Icon name={'table-stats'} size={26} color={colors.palette.whiteFF} />
      </TouchableOpacity>

      {store.PokerTables.hasOpenTables && (
        <>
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
          <PokerTableModals/>
        </>
      )}
    </View>
  )
})
