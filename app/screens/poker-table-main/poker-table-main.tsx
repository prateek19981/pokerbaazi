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

import { LobbyReconnectingLoader } from '@components'

import { PokerTableView } from './../poker-table-view/poker-table-view'
import { PokerTableTabs } from './poker-table-tabs'
import { PokerTableModals } from './poker-table-modals'

const Tab = createMaterialTopTabNavigator()

const TABLE_INIT_MESSAGE = 'Initializing game table...'

export const PokerTableMain: React.FunctionComponent<PokerTableMainProps> = observer(props => {

  const store = useStores()
  const navigation = useNavigation()
  const lobbyReconnectingLoaderRef = useRef(null)

  // const [forceShowBlocker, setForceShowBlocker] = useState(true)
  const openTableIds = (props.route && props.route.params && props.route.params.openTableIds) || []
  // const [isDataLoaded, setDataLoaded] = useState(false)
  // const [isBlockerVisible, setIsBlockerVisible] = useState(false)

  // console.log('openTableIds: ', JSON.stringify(openTableIds))

  const handleOpenDrawer = () => store.PokerModals.setShowPokerDrawer(true)

  const handleOpenStats = () => {
    if (store.PokerTables.activeTable.lobbyId === 1) {
      store.PokerModals.setShowGameStats({ isVisible: true })
    } else {
      store.PokerModals.setShowMiniTourneyLobby(true)
    }
  }
  const handleOpenTable = async (table) => {
    requestAnimationFrame(() => {
      // console.log('handleOpenTable - navigation.navigate causing the re-render')
      navigation.navigate(table.identifier)
    })
  }

  const handleJoinTable = async () => {

    // Forcefully show blocker screen before similar table tab is shown
    lobbyReconnectingLoaderRef.current.show(200, TABLE_INIT_MESSAGE)

    const table = await store.PokerTables.joinTable()

    if (table) {
      requestAnimationFrame(() => {
        // console.log('handleJoinTable - navigation.navigate causing the re-render')
        navigation.navigate(table.identifier)
      })
    } else {
      Alert.alert('Information', 'No similar table found!')
    }
  }

  const onActiveScreenChange = (activeScreens: number[]) => {
    store.PokerTables.openTables.forEach((table, index) => {
      table.setShouldQueueEvents(!activeScreens.includes(index))
      // TODO: Why aren't we executing a queue here? Queue is handled in the table view.
    })
  }

  useKeepAwake()

  useEffect(() => {
    const visible = !store.PokerTables.areAllTablesReady
    const duration = !store.PokerTables.hasOpenTables ? 0 : 200
    if (visible) {
      lobbyReconnectingLoaderRef.current.show(duration, TABLE_INIT_MESSAGE)
    } else {
      lobbyReconnectingLoaderRef.current.hide(duration)
    }
  }, [store.PokerTables.areAllTablesReady])

  useEffect(() => {
    (async () => {
      const result = await Promise.all(openTableIds.map(tableInfo => store.PokerTables.openTable(tableInfo)))
      if (result[result.length - 1]) handleOpenTable(result[result.length - 1])
      // setDataLoaded(true)
    })()
    return () => {
      if (store.PokerTables.activeTable) {
        store.PokerTables.activeTable.setShouldQueueEvents(true)
      }
    }
  }, [])

  const tabNavigator = useMemo(() => {
    return (
      <Tab.Navigator
        lazy={false}
        backBehavior={'none'}
        sceneContainerStyle={{ backgroundColor: colors.palette.black1A }}
        // Commenting this out, since while at least one table is loading,
        // our TabNavigator is behind the blocker screen. Eliminates re-render.
        // swipeEnabled={store.PokerTables.areAllTablesReady}
        tabBar={props => (
          <PokerTableTabs
            {...props}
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
    )
  }, [store.PokerTables.openTables.length])

  // const onLoaderShow = useCallback(() => {
  //   !isBlockerVisible && setIsBlockerVisible(true)
  // }, [])

  // console.log('RENDER', JSON.stringify({
  //   // isBlockerVisible,
  //   areAllTablesReady: store.PokerTables.areAllTablesReady,
  //   openTables: store.PokerTables.openTables.length
  // }))

  return (
    <View style={styles.Container}>

      <StatusBar hidden={true} />

      <LobbyReconnectingLoader
        ref={lobbyReconnectingLoaderRef}
        // onLoaderShow={onLoaderShow}
        // onPress={() => store.PokerTables.setBlockerVisible(false)}
      />

      <TouchableOpacity style={styles.TableTopMenuButtonMenu} onPress={() => handleOpenDrawer()}>
        <Icon name={'table-menu'} size={26} color={colors.palette.whiteFF} />
      </TouchableOpacity>

      <TouchableOpacity style={styles.TableTopMenuButtonStat} onPress={() => handleOpenStats()}>
        <Icon name={'table-stats'} size={26} color={colors.palette.whiteFF} />
      </TouchableOpacity>

      {store.PokerTables.hasOpenTables && (
        <>
          {tabNavigator}
          <PokerTableModals/>
        </>
      )}

      {/* { isBlockerVisible && <PokerTableModals/> } */}
    </View>
  )
})
