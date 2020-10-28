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

export const PokerTableMain: React.FunctionComponent<PokerTableMainProps> = observer(props => {

  useKeepAwake()
  const store = useStores()
  const navigation = useNavigation()
  const lobbyReconnectingLoaderRef = useRef(null)

  const [forceShowBlocker, setForceShowBlocker] = useState(true)
  const openTableIds = (props.route && props.route.params && props.route.params.openTableIds) || []
  const [isDataLoaded, setDataLoaded] = useState(false)
  const [isBlockerVisible, setIsBlockerVisible] = useState(false)

  const handleOpenDrawer = useRef(() => store.PokerModals.setShowPokerDrawer(true)).current

  const handleOpenStats = useRef(() => store.PokerModals.setShowGameStats({ isVisible: true })).current

  const handleOpenTable = useRef(async (table) => {
    requestAnimationFrame(() => { navigation.navigate(table.identifier) })
  }).current

  const handleJoinTable = useRef(async () => {

    // Forcefully show blocker screen
    setForceShowBlocker(false)

    const table = await store.PokerTables.joinTable()

    // Once similar table is open, we
    // let blocker screen hide normally,
    // once all tables are ready.
    setForceShowBlocker(true)

    if (table) {
      requestAnimationFrame(() => { navigation.navigate(table.identifier) })
    } else {
      Alert.alert('Information', 'No similar table found!')
    }
  }).current

  const onActiveScreenChange = (activeScreens: number[]) => {
    store.PokerTables.openTables.forEach((table, index) => {
      table.setShouldQueueEvents(!activeScreens.includes(index))
      // TODO: Why aren't we executing a queue here? Queue is handled in the table view.
    })
  }

  useEffect(() => {
    const blockerVisible = (!store.PokerTables.areAllTablesReady || !forceShowBlocker)
    const duration = !store.PokerTables.hasOpenTables ? 0 : 200
    const text = 'Initializing game table...'
    if (blockerVisible) {
      lobbyReconnectingLoaderRef.current.show(duration, text)
    } else {
      lobbyReconnectingLoaderRef.current.hide(duration)
    }
  }, [store.PokerTables.areAllTablesReady, forceShowBlocker])

  useEffect(() => {
    (async () => {
      const result = await Promise.all(openTableIds.map(tableInfo => store.PokerTables.openTable(tableInfo)))
      if (result[result.length - 1]) handleOpenTable(result[result.length - 1])
      setDataLoaded(true)
    })()
    return () => {
      if (store.PokerTables.activeTable) {
        store.PokerTables.activeTable.setShouldQueueEvents(true)
      }
    }
  }, [])

  const onLoaderShow = useCallback(() => {
    !isBlockerVisible && setIsBlockerVisible(true)
  }, [])

  return (
    <View style={styles.Container}>

      <StatusBar hidden={true} />

      <LobbyReconnectingLoader
        ref={lobbyReconnectingLoaderRef}
        // onLoaderShow={onLoaderShow}
        // onPress={() => store.PokerTables.setBlockerVisible(false)}
      />

      {
        store.PokerTables.hasOpenTables && isDataLoaded
          ? <>
            {/* {console.log("POKER TABLE MAIN RENDER ------>", */}
            {/*  JSON.stringify({ */}
            {/*    // isDataLoaded, */}
            {/*    // isBlockerVisible, */}
            {/*    // openTables: store.PokerTables.openTables.length, */}
            {/*    // hasOpenTables: store.PokerTables.hasOpenTables, */}
            {/*    areAllTablesReady: store.PokerTables.areAllTablesReady, */}
            {/*    // openTables: store.PokerTables.openTables */}
            {/*  }))} */}
            <TouchableOpacity style={styles.TableTopMenuButtonMenu} onPress={handleOpenDrawer}>
              <Icon name={'table-menu'} size={26} color={colors.palette.whiteFF} />
            </TouchableOpacity>

            <TouchableOpacity style={styles.TableTopMenuButtonStat} onPress={handleOpenStats}>
              <Icon name={'table-stats'} size={26} color={colors.palette.whiteFF} />
            </TouchableOpacity>

            <Tab.Navigator
              lazy={false}
              backBehavior={'none'}
              sceneContainerStyle={{ backgroundColor: colors.palette.black1A }}
              swipeEnabled={store.PokerTables.areAllTablesReady}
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
            <PokerTableModals />
          </> : null
      }
    </View>
  )
})
