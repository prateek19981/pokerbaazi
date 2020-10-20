import React, { useEffect, useState } from 'react'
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
import { PokerModalTheme } from './../poker-modal-theme/poker-modal-theme'
import { PokerModalGameTableStats } from './../poker-modal-game-table-stats/poker-modal-game-table-stats'
import { PokerModalBuyIn } from './../poker-modal-buy-in/poker-modal-buy-in'
import { PokerModalOpponent } from './../poker-modal-opponent/poker-modal-opponent'
import { PokerModalTopup } from '../poker-modal-topup/poker-modal-topup'
import { PokerModalHandHistory } from '../poker-modal-hand-history/poker-modal-hand-history'

import { PokerTableView } from './../poker-table-view/poker-table-view'
import { PokerTableTabs } from './poker-table-tabs'
import { TableNavigator } from '../../navigation/table-navigator'

const Tab = createMaterialTopTabNavigator()

export const PokerTableMain: React.FunctionComponent<PokerTableMainProps> = observer(props => {
  const { route } = props
  const tableInfo = (route.params && route.params.tableInfo) || {}
  const store = useStores()
  const navigation = useNavigation()
  const _visible = store.isAppReady && !store.PokerTables.areAllTablesReady
  const _animationDuration = !store.PokerTables.hasOpenTables ? 0 : 200
  const [isMounted, setMount] = useState(true)

  const toggleDrawer = () => {
    store.PokerModals.setShowPokerDrawer(true)
  }

  const toggleStats = () => store.PokerModals.setShowGameStats({ isVisible: true })

  const handleOpenTable = async table => {
    requestAnimationFrame(() => {
      navigation.navigate(table.id)
    })
  }

  const onJoinSimilarPress = async () => {
    store.PokerTables.setSimilarTableReady(false)
  }

  const handleJoinTable = async () => {
    const table = await store.PokerTables.joinTable()
    if (table) {
      requestAnimationFrame(() => {
        navigation.navigate(table.id)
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
      setMount(true)
      if (isMounted) {
        if (Object.keys(tableInfo).length) {
          const table = await store.PokerTables.openTable(tableInfo)
          // store.PokerTables.openTables.find(table => table.roomId === roomId)
          if (table) handleOpenTable(table)
        }
      }
    })()
    return () => {
      setMount(false)
      if (store.PokerTables.activeTable) {
        store.PokerTables.activeTable.setShouldQueueEvents(true)
      }
    }
  }, [])

  return (
    <View style={styles.Container}>
      <StatusBar hidden={true} />

      <LobbyReconnectingLoader
        message={'Initializing game table...'}
        animationDuration={_animationDuration}
        visible={_visible}
        onLoaderShow={!store.PokerTables.isSimilarTableReady && handleJoinTable}
      />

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
              handleJoinSimilarTable={onJoinSimilarPress}
              onActiveScreenChange={onActiveScreenChange}
            />
          )}
          swipeEnabled={store.PokerTables.areAllTablesReady}
        >
          {store.PokerTables.openTables.map((table, index) => (
            <Tab.Screen key={table.id} name={table.id}>
              {() => <PokerTableView table={table}/>}
            </Tab.Screen>
          ))}
        </Tab.Navigator>
      )}

      <TableNavigator/>
      <PokerModalBuyIn />
      <PokerModalOpponent />
      <PokerModalGameTableStats />
      <PokerModalSettings />
      <PokerModalTheme/>
      <PokerModalTopup />
    </View>
  )
})
