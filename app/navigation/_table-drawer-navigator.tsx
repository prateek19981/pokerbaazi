import { createDrawerNavigator } from '@react-navigation/drawer'
import React, { useEffect, useState } from 'react'
import { colors } from '../theme'
import styles from '../components/table-drawer/table-drawer.styles'
import { TableDrawerProps } from '../components/table-drawer/table-drawer.props'
import { TableDrawerContent } from '../components'

import { LobbyHomeScreen } from '../screens'

const Drawer = createDrawerNavigator()

export const TableDrawer: React.FunctionComponent<TableDrawerProps> = () => {
  const [isInitRender, setInitRender] = useState(true)

  useEffect(() => {
    setInitRender(false)
  }, [])

  return (
    <Drawer.Navigator
      drawerStyle={{ opacity: isInitRender ? 0 : 1 }}
      drawerContentOptions={{
        activeTintColor: colors.palette.pinkE9,
        labelStyle: styles.LabelStyle,
      }}
      drawerContent={props => <TableDrawerContent />}
    >
      <Drawer.Screen name="game-table-drawer" component={LobbyHomeScreen}/>
    </Drawer.Navigator>
  )
}
