import React, { useEffect } from 'react'
import { Alert, StatusBar, TouchableOpacity, View } from 'react-native'
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs'
import { useStores } from '@models'
import { DrawerActions, useNavigation } from '@react-navigation/native'
import { useKeepAwake } from 'expo-keep-awake'
import { styles } from './poker-table-main.styles'
import { PokerTableMainProps } from './poker-table-main.props'
import { colors, Icon } from '@theme'
import { observer } from 'mobx-react-lite'

import { LobbyReconnectingLoader } from '@components'
import { PokerModalSettings } from './../poker-modal-settings/poker-modal-settings'
import { PokerModalGameTableStats } from './../poker-modal-game-table-stats/poker-modal-game-table-stats'
import { PokerModalBuyIn } from './../poker-modal-buy-in/poker-modal-buy-in'
import { PokerModalOpponent } from './../poker-modal-opponent/poker-modal-opponent'
import { PokerModalTopup } from '../poker-modal-topup/poker-modal-topup'

import { PokerTableView } from './../poker-table-view/poker-table-view'
import { PokerTableTabs } from './poker-table-tabs'

const Tab = createMaterialTopTabNavigator()

export const PokerTableMain: React.FunctionComponent<PokerTableMainProps> = observer(props => {
  const { route } = props
  const { roomId, serverId, tournamentId, gameType, lobbyId, gameVariant, serverUrl } = route.params || {}
  const store = useStores()
  const navigation = useNavigation()

  const toggleDrawer = () => navigation.dispatch(DrawerActions.toggleDrawer())
  const toggleStats = () => store.PokerModals.setShowGameStats({ isVisible: true })

  const handleOpenTable = async (route) => {
    requestAnimationFrame(() => {
      navigation.navigate(route.name)
    })
  }

  const handleJoinTable = async () => {
    const table = await store.PokerTables.joinTable()
    if (table) {
      requestAnimationFrame(() => {
        navigation.navigate(table.id)
      })
    } else {
      Alert.alert('No similar table found!')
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
      await store.PokerTables.openTable(roomId, tournamentId, serverId, lobbyId, gameType, serverUrl)
      const table = store.PokerTables.openTables.find(table => table.roomId === roomId)
      if (table) handleOpenTable({ name: table.id })
    })()
    return () => {
      store.PokerTables.activeTable && store.PokerTables.activeTable.setShouldQueueEvents(true)
    }
  }, [])

  return (
    <View style={styles.Container}>

      <StatusBar hidden={true} />

      <LobbyReconnectingLoader type={'table'} message={'Initializing game table...'} />

      <TouchableOpacity style={styles.TableTopMenuButtonMenu} onPress={() => toggleDrawer()}>
        <Icon name={'table-menu'} size={26} color={colors.palette.whiteFF} />
      </TouchableOpacity>

      <TouchableOpacity style={styles.TableTopMenuButtonStat} onPress={() => toggleStats()}>
        <Icon name={'table-stats'} size={26} color={colors.palette.whiteFF} />
      </TouchableOpacity>

      {store.PokerTables.hasOpenTables && (
        <Tab.Navigator
          sceneContainerStyle={{ backgroundColor: colors.palette.black1A }}
          tabBar={props => (
            <PokerTableTabs
              {...props}
              handleOpenTable={handleOpenTable}
              handleJoinSimilarTable={handleJoinTable}
              onActiveScreenChange={onActiveScreenChange}
              gameVariant={gameVariant}
            />
          )}
        >
          {store.PokerTables.openTables.map((table, index) => (
            <Tab.Screen key={table.id} name={table.id}>
              {() => <PokerTableView tableTabIndex={index} />}
            </Tab.Screen>
          ))}
        </Tab.Navigator>
      )}

      <PokerModalBuyIn />
      <PokerModalOpponent />
      <PokerModalGameTableStats />
      <PokerModalSettings />
      <PokerModalTopup />

    </View>
  )
})
