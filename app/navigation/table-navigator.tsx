import React, { useRef, useState } from 'react'
import { Device } from '@utils'
import { createDrawerNavigator } from '@react-navigation/drawer'

import { TableDrawer, TableMain } from '../screens'

const screenWidth = Device.screenWidth

const drawerStyle = {
  width: screenWidth * 0.8,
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

  return (
    <Drawer.Navigator
      drawerStyle={drawerStyle}
      drawerContentOptions={drawerContentOptions}
      drawerContent={props => <TableDrawer {...props} />}
    >
      <Drawer.Screen name="table-drawer" initialParams={route.params}>
        {props => <TableMain {...props} />}
      </Drawer.Screen>
    </Drawer.Navigator>
  )
}
