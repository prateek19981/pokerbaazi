import React from 'react'
import { Device } from '@utils'
import { createDrawerNavigator } from '@react-navigation/drawer'

import { TableDrawer, TableMain } from '../screens'

import { colors } from '@theme'

const screenWidth = Device.screenWidth

const drawerStyle = {
  width: screenWidth * 0.8,
}

const drawerContentOptions = {
  activeTintColor: colors.palette.pinkE9,
  labelStyle: {
    fontSize: 14,
    color: colors.palette.black,
  },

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
