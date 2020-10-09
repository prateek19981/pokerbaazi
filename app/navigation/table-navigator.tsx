import React from 'react'
import { Device } from '@utils'
import { useStores } from '@models'
import { createDrawerNavigator } from '@react-navigation/drawer'

import { PokerDrawer, PokerTableMain } from '../screens'
import { useObserver } from 'mobx-react-lite'

const screenWidth = Device.screenWidth

const drawerStyle = {
  width: screenWidth * 0.8,
  backgroundColor: 'transparent'
}

const drawerContentOptions = {}

const Drawer = createDrawerNavigator()

interface TableNavigatorProps {
  route: {
    params: {
      roomId: number
      serverId: number
      tournamentId: number
      gameType: number
      lobbyId: number
    }
  }
}

export function TableNavigator(props: TableNavigatorProps) {
  const { route } = props
  const store = useStores()

  return useObserver(() => (
    <Drawer.Navigator
      drawerStyle={drawerStyle}
      screenOptions={{
        swipeEnabled: !store.PokerModals.showTableSettings
      }}
      drawerContentOptions={drawerContentOptions}
      drawerContent={props => <PokerDrawer {...props} />}
    >
      <Drawer.Screen name="table-drawer" initialParams={route.params}>
        {props => <PokerTableMain {...props} />}
      </Drawer.Screen>
    </Drawer.Navigator>
  ))
}
