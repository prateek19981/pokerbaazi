import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { Alert, TouchableOpacity, View, Text, Image } from 'react-native'
import { createCustomTopTabNavigator } from '../../navigation/custom-top-tab-navigator'
import { useNavigation, useFocusEffect } from '@react-navigation/native'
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

import { StatusBar } from '@components'
import { PokerTableView } from '../poker-table-view/poker-table-view'
import { TableTabs } from './components/table-tabs/table-tabs'
import { TableBlocker, GAME_BLOCKER_CONFIG, FADE_DURATION } from './components/table-blocker/table-blocker'

import { trace, intercept, autorun, reaction, isObservable } from 'mobx'
import { onPatch } from 'mobx-state-tree'
import { images } from '../poker-table-view/poker-table-view.images'

const Tab = createCustomTopTabNavigator()

// FIXME: Try eliminate excessive re-renders by:
//
// - by patching https://github.com/satya164/react-native-tab-view
// - by introducing a custom tab navigator (not part of the react navigation)
// - by optimizing isReady reactive behavior
//   - use MobX's intercept (https://mobx.js.org/intercept-and-observe.html)
//   - use a manually-updated custom reactive field (allows to eliminate 1-2 re-renders)
// Uncomment to debug re-rendering. Remove all logs once resolved.
//

export const PokerTableMain: React.FunctionComponent<PokerTableMainProps> = observer(props => {

  const store = useStores()
  const navigation = useNavigation()
  const blockerRef = useRef(null)

  const [canRender, setCanRender] = useState(false)

  // This monitors game table tab switching, tracks in-between-tables state
  // and supports 60-FPS accuracy. In case user is swiping in-between tables,
  // two tables will play animations simultaneously, so there is an illusion
  // of an inifinitely playing animations. Once the last pixel of any table
  // becomes invisible, that table immediately switches into a queued mode.
  const onActiveScreenChange = useCallback((activeScreens: number[]) => {
    store.PokerTables.openTables.forEach((table, index) => {
      table.setForceActive(activeScreens.includes(index))
    })
  }, [])

  const handleOpenMenu = useCallback(() => {
    store.PokerTables.setShowPokerMenu(true)
  }, [])

  const handleOpenStat = useCallback(() => {
    if (store.PokerTables.activeTable.isTourney) {
      store.PokerTables.setShowMiniTourneyLobby({ isVisible: true })
    } else {
      store.PokerTables.setShowGameStats({ isVisible: true })
    }
  }, [])

  const handleOpenTable = useCallback(async (table) => {
    requestAnimationFrame(() => {
      navigation.navigate(table.id)
    })
  }, [])

  const handleJoinTable = useCallback(async () => {
    blockerRef.current.show(GAME_BLOCKER_CONFIG.JOIN_TABLE)
    const table = await store.PokerTables.joinTable()
    store.PokerTables.setActiveTable(table)
    requestAnimationFrame(() => table && navigation.navigate(table.id))
    if (!table) {
      Alert.alert('Information', 'No similar table found!', [{
        onPress: () => blockerRef.current.hide()
      }])
    }
  }, [])

  useFocusEffect(
    useCallback(() => {
      (async () => {
        const openTableIds = (props.route && props.route.params && props.route.params.openTableIds) || []
        console.log('PokerTableMain - OPENING TABLES, roomIds: ', openTableIds.map(id => id.roomId).join(', '))
        if (openTableIds.length) {
          const openTablePromises = openTableIds.map(tableId => store.PokerTables.openTable(tableId))
          const tables = await Promise.all(openTablePromises) // Wait till all tables open
          store.PokerTables.setActiveTable(tables[tables.length - 1])
          const activeTable = store.PokerTables.activeTable
          if (activeTable) requestAnimationFrame(() => navigation.navigate(activeTable.id))
        }
        setCanRender(true)
      })()
    }, [props && props.route && props.route.params && props.route.params.openTableIds])
  )

  useEffect(() => {
    console.log('PokerTableMain - MOUNT')
    return () => {
      console.log('PokerTableMain - UNMOUNT')
    }
  }, [])

  useFocusEffect(
    useCallback(() => {

      console.log('PokerTableMain - FOCUS')
      KeepAwake.activateKeepAwake()
      store.PokerTables.setFocused(true)

      return () => {
        console.log('PokerTableMain - BLUR')
        store.PokerTables.setFocused(false)
        KeepAwake.deactivateKeepAwake()
      }

    }, [])
  )

  const onReconnect = useCallback(() => {
    store.PokerTables.openTables.map((table) => table.connect())
  }, [store.PokerTables.openTable])

  const onGoBack = useCallback(() => {
    navigation.navigate('LobbyNavigator')
  }, [])

  useFocusEffect(
    useCallback(() => {
      if (!store.PokerTables.isReady) {

        console.log('PokerTableMain - BLOCK')
        if (store.PokerTables.isCannotConnect) {
          blockerRef.current.show(GAME_BLOCKER_CONFIG.CANNOT_CONNECT)
        } else if (store.PokerTables.isReconnecting) {
          blockerRef.current.show(GAME_BLOCKER_CONFIG.RECONNECTING)
        } else {
          blockerRef.current.show(GAME_BLOCKER_CONFIG.INITIALIZING)
        }

      } else {
        console.log('PokerTableMain - UNBLOCK')
        blockerRef.current.hide()
      }
    }, [store.PokerTables.isReady, store.PokerTables.isReconnecting, store.PokerTables.isCannotConnect])
  )

  const modals = useMemo(() => {
    return !canRender ? null : (
      <>
        <PokerModalMenu />
        <PokerModalSettings />
        <PokerModalTheme />
        <PokerModalPlayerDetails />
        <PokerModalGameTableStats />
        <PokerModalMiniTourney />
        <PokerModalHandHistory />
        <PokerModalChat/>
        <PokerModalBuyIn />
        <PokerModalTopup />
      </>
    )
  }, [canRender])

  const tables = useMemo(() => {
    return (!canRender || !store.PokerTables.openTables.length) ? (
      <View style={styles.TabSceneContainerStyle}>
        <Image
          style={styles.TableBackground}
          source={images.Desk}
          fadeDuration={0}
          resizeMode={'contain'}
        />
      </View>
    ) : (
      <Tab.Navigator
        lazy={false}
        removeClippedSubviews={false}
        backBehavior={'none'}
        sceneContainerStyle={styles.TabSceneContainerStyle}
        timingConfig={{ duration: 200 }}
        tabBar={props => (
          <TableTabs {...props}
            handleOpenTable={handleOpenTable}
            handleJoinSimilarTable={handleJoinTable}
            onActiveScreenChange={onActiveScreenChange}
          />
        )}
      >
        {store.PokerTables.openTables.map((table, index) => (
          <Tab.Screen key={table.id} name={table.id}>
            {() => <PokerTableView table={table} />}
          </Tab.Screen>
        ))}
      </Tab.Navigator>
    )
  }, [canRender, store.PokerTables.openTables.length])

  return (
    <View style={styles.Container}>

      <StatusBar barStyle={'light-content'} translucent={true} animated={false} hidden={true}/>

      {canRender && <>

        <TouchableOpacity style={styles.TableTopMenuButtonMenu} onPress={handleOpenMenu}>
          <Icon name={'table-menu'} size={26} color={colors.palette.whiteFF} />
        </TouchableOpacity>

        <TouchableOpacity style={styles.TableTopMenuButtonStat} onPress={handleOpenStat}>
          <Icon name={'table-stats'} size={26} color={colors.palette.whiteFF} />
        </TouchableOpacity>

      </>}

      {modals}

      {tables}

      <TableBlocker
        ref={blockerRef}
        onGoBack={onGoBack}
        onReconnect={onReconnect}
      />

    </View>
  )
})
