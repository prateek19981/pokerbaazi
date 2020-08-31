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
  const [themeSettingsVisible, setThemeSettingsVisible] = useState(null)
  const [tableSettingsVisible, setTableSettingsVisible] = useState(null)
  const [topUpModalData, setTopUpModalData] = useState({ tableId: '', isVisible: false })

  return (
    <Drawer.Navigator
      drawerStyle={drawerStyle}
      drawerContentOptions={drawerContentOptions}
      drawerContent={props => (
        <TableDrawer
          showThemeSettings={() => setThemeSettingsVisible(true)}
          showTableSettings={() => setTableSettingsVisible(true)}
          showTopUpModal={tableId => setTopUpModalData({ tableId, isVisible: true })}
        />
      )}
    >
      <Drawer.Screen name="table-drawer" initialParams={route.params}>
        {props => (
          <TableMain
            themeSettingsVisible={themeSettingsVisible}
            tableSettingsVisible={tableSettingsVisible}
            topUpModalData={topUpModalData}
            hideTopUpModal={tableId => setTopUpModalData({ tableId, isVisible: false })}
            hideThemeSettings={() => setThemeSettingsVisible(false)}
            hideTableSettings={() => setTableSettingsVisible(false)}
            {...props}
          />
        )}
      </Drawer.Screen>
    </Drawer.Navigator>
  )
}
