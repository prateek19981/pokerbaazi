import React from 'react'
import { Device } from '@utils'
import { createDrawerNavigator } from '@react-navigation/drawer'

import { TableDrawer, TableMain } from '../screens'

const screenWidth = Device.screenWidth

const drawerStyle = {
  width: screenWidth * 0.8,
}

const drawerContentOptions = {
}

const Drawer = createDrawerNavigator()

export function TableNavigator({ route }) {
  return (
    <Drawer.Navigator
      drawerStyle={drawerStyle}
      drawerContentOptions={drawerContentOptions}
      drawerContent={props => <TableDrawer/>}
    >
      <Drawer.Screen
        name="table-drawer"
        initialParams={route.params}
        component={TableMain}
      />
    </Drawer.Navigator>
  )
}
