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

const BLOCKER_FADE_DURATION = 200
const TABLE_INIT_MESSAGE = 'Initializing game table...'

export const PokerTableMain: React.FunctionComponent<PokerTableMainProps> = observer(props => {

  const store = useStores()
  const navigation = useNavigation()
  const blockerRef = useRef(null)

  const [canRender, setCanRender] = useState(false)

  const onActiveScreenChange = useCallback((activeScreens: number[]) => {
    store.PokerTables.openTables.forEach((table, index) => {
      table.setShouldQueueEvents(!activeScreens.includes(index))
    })
  }, [])

  const onComponentUnmount = useCallback(() => {
    if (store.PokerTables.activeTable) {
      store.PokerTables.activeTable.setShouldQueueEvents(true)
    }
  }, [])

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
    blockerRef.current.show(BLOCKER_FADE_DURATION, TABLE_INIT_MESSAGE)

    const table = await store.PokerTables.joinTable()

    if (table) {
      requestAnimationFrame(() => {
        navigation.navigate(table.identifier)
      })
    } else {
      Alert.alert('Information', 'No similar table found!', [{
        onPress: () => blockerRef.current.hide(BLOCKER_FADE_DURATION)
      }])
    }
  }

  useEffect(() => {

    KeepAwake.activateKeepAwake()

    ;(async () => {

      const openTableCount = store.PokerTables.openTables.length
      const openTableIds = (props.route && props.route.params && props.route.params.openTableIds) || []
      const openTables = await Promise.all(openTableIds.map(tableInfo => store.PokerTables.openTable(tableInfo)))

      // Only change activeTable if at least one new table opened.
      // Calling handleOpenTable without this condition would override
      // activeTable restored from MST/AsyncStorage.
      if (openTableCount < store.PokerTables.openTables.length) {
        requestAnimationFrame(() => {
          navigation.navigate(store.PokerTables.activeTable.identifier)
        })
      }

      setCanRender(true)

    })()

    return () => {
      KeepAwake.deactivateKeepAwake()
      onComponentUnmount()
    }

  }, [])

  useEffect(() => {
    if (!store.PokerTables.areAllTablesReady) {
      blockerRef.current.show(0, TABLE_INIT_MESSAGE)
    } else {
      navigation.navigate(store.PokerTables.activeTable.identifier)
      blockerRef.current.hide(BLOCKER_FADE_DURATION)
    }
  }, [store.PokerTables.areAllTablesReady])

  return (
    <View style={styles.Container}>

      <StatusBar hidden={true} />

      <GameBlocker ref={blockerRef} message={TABLE_INIT_MESSAGE}/>

      <TouchableOpacity style={styles.TableTopMenuButtonMenu} onPress={() => handleOpenMenu()}>
        <Icon name={'table-menu'} size={26} color={colors.palette.whiteFF} />
      </TouchableOpacity>

      <TouchableOpacity style={styles.TableTopMenuButtonStat} onPress={() => handleOpenStats()}>
        <Icon name={'table-stats'} size={26} color={colors.palette.whiteFF} />
      </TouchableOpacity>

      {canRender && store.PokerTables.hasOpenTables && (
        <>
          <Tab.Navigator
            lazy={false}
            backBehavior={'none'}
            sceneContainerStyle={styles.TabSceneContainerStyle}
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
        </>
      )}

      { canRender &&
        <>
          <PokerModalMenu />
          <PokerModalBuyIn />
          <PokerModalGameTableStats />
          <PokerModalSettings />
          <PokerModalTheme />
          <PokerModalTopup />
          <PokerModalChat/>
          <PokerModalHandHistory />
          <PokerModalPlayerDetails />
        </>
      }

    </View>
  )
})
