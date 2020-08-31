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

export function TableNavigator({ route }) {
  const [themeSettingsVisible, setThemeSettingsVisible] = useState(null)
  const [tableSettingsVisible, setTableSettingsVisible] = useState(null)

  return (
    <Drawer.Navigator
      drawerStyle={drawerStyle}
      drawerContentOptions={drawerContentOptions}
      drawerContent={props => (
        <TableDrawer
          showThemeSettings={() => setThemeSettingsVisible(true)}
          showTableSettings={() => setTableSettingsVisible(true)}
        />
      )}
    >
      <Drawer.Screen name="table-drawer" initialParams={route.params}>
        {props => (
          <TableMain
            themeSettingsVisible={themeSettingsVisible}
            tableSettingsVisible={tableSettingsVisible}
            hideThemeSettings={() => setThemeSettingsVisible(false)}
            hideTableSettings={() => setTableSettingsVisible(false)}
            {...props}
          />
        )}
      </Drawer.Screen>
    </Drawer.Navigator>
  )
}
