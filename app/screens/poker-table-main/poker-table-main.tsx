import React, { useEffect, useRef, useState } from 'react'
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

import { PokerModalSettings } from './../poker-modal-settings/poker-modal-settings'
import { PokerModalTheme } from './../poker-modal-theme/poker-modal-theme'
import { PokerModalGameTableStats } from './../poker-modal-game-table-stats/poker-modal-game-table-stats'
import { PokerGameTableChat } from '../poker-modal-chat/poker-table-chat'

import { PokerModalBuyIn } from './../poker-modal-buy-in/poker-modal-buy-in'
import { PokerModalTopup } from '../poker-modal-topup/poker-modal-topup'
import { PokerModalHandHistory } from '../poker-modal-hand-history/poker-modal-hand-history'
import { PokerModalPlayerDetails } from '../poker-modal-player-details/poker-modal-player-details'

import { PokerTableView } from './../poker-table-view/poker-table-view'
import { PokerTableTabs } from './poker-table-tabs'
import { TableNavigator } from '../../navigation/table-navigator'

const Tab = createMaterialTopTabNavigator()

export const PokerTableMain: React.FunctionComponent<PokerTableMainProps> = observer(props => {

  const store = useStores()
  const navigation = useNavigation()
  const lobbyReconnectingLoaderRef = useRef(null)

  const [forceShowBlocker, setForceShowBlocker] = useState(true)
  const openTableIds = (props.route && props.route.params && props.route.params.openTableIds) || []

  // const blockerVisible = store.isAppLoaded && (!store.PokerTables.areAllTablesReady || !forceShowBlocker)
  // const blockerDuration = !store.PokerTables.hasOpenTables ? 0 : 200

  const [isDataLoaded, setDataLoaded] = useState(false)
  // const [isBlockerVisible, setIsBlockerVisible] = useState(false)

  const handleOpenDrawer = () => store.PokerModals.setShowPokerDrawer(true)

  const handleOpenStats = () => store.PokerModals.setShowGameStats({ isVisible: true })

  const handleOpenTable = async (table) => {
    requestAnimationFrame(() => {
      navigation.navigate(table.identifier)
    })
  }

  const handleJoinTable = async () => {

    // Forcefully show blocker screen
    setForceShowBlocker(false)

    const table = await store.PokerTables.joinTable()

    // Once similar table is open, we
    // let blocker screen hide normally,
    // once all tables are ready.
    setForceShowBlocker(true)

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
      // TODO: Why aren't we executing a queue here? Queue is handled in the table view.
    })
  }

  useKeepAwake()

  // useEffect(() => {
  //   const blockerVisible = store.isAppLoaded && (!store.PokerTables.areAllTablesReady || !forceShowBlocker)
  //   if (blockerVisible) {
  //     // setTimeout(() => { setIsBlockerVisible(true) }, 0)
  //     lobbyReconnectingLoaderRef.current.show()
  //   } else {
  //     lobbyReconnectingLoaderRef.current.hide()
  //   }
  // }, [store.isAppLoaded, store.PokerTables.areAllTablesReady, forceShowBlocker])
  //
  // useEffect(() => {
  //   lobbyReconnectingLoaderRef.current.setAnimationDuration(!store.PokerTables.hasOpenTables ? 0 : 200)
  // }, [store.PokerTables.hasOpenTables])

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

  // const modals = useMemo(() => {
  //   return (
  //     <>
  //       <TableNavigator />{/* 135ms */}
  //       <PokerModalBuyIn />{/* 135ms + 30ms */}
  //       <PokerModalGameTableStats />{/* 135ms + 0ms */}
  //       <PokerModalSettings />{/* 135ms + 50ms */}
  //       <PokerModalTheme />{/* 135ms + 15ms */}
  //       <PokerModalTopup />{/* 135ms + 30ms */}
  //       <PokerGameTableChat/>{/* 135ms + 30ms */}
  //       <PokerModalHandHistory />{/* 135ms + 10ms */}
  //       <PokerModalPlayerDetails />{/* 135ms + 1965ms */}
  //       <PokerGameTableChat/>
  //     </>
  //   )
  // }, [])

  return (
    <View style={styles.Container}>

      <StatusBar hidden={true} />

      <LobbyReconnectingLoader
        ref={lobbyReconnectingLoaderRef}
        message={'Initializing game table...'}
        // onLoaderShow={() => store.PokerTables.setBlockerVisible(true)}
        // onPress={() => store.PokerTables.setBlockerVisible(false)}
      />

      <TouchableOpacity style={styles.TableTopMenuButtonMenu} onPress={() => handleOpenDrawer()}>
        <Icon name={'table-menu'} size={26} color={colors.palette.whiteFF} />
      </TouchableOpacity>

      <TouchableOpacity style={styles.TableTopMenuButtonStat} onPress={() => handleOpenStats()}>
        <Icon name={'table-stats'} size={26} color={colors.palette.whiteFF} />
      </TouchableOpacity>

      {store.PokerTables.hasOpenTables && isDataLoaded && (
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
      )}

      {/* { isBlockerVisible && modals } */}

      <TableNavigator />{/* 135ms */}
      <PokerModalBuyIn />{/* 135ms + 30ms */}
      <PokerModalGameTableStats />{/* 135ms + 0ms */}
      <PokerModalSettings />{/* 135ms + 50ms */}
      <PokerModalTheme />{/* 135ms + 15ms */}
      <PokerModalTopup />{/* 135ms + 30ms */}
      <PokerGameTableChat />{/* 135ms + 30ms */}
      <PokerModalHandHistory />{/* 135ms + 10ms */}
      <PokerModalPlayerDetails />{/* 135ms + 1965ms */}
      <PokerGameTableChat />

    </View>
  )
})
