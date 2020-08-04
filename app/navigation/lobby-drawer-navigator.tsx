import { createDrawerNavigator } from '@react-navigation/drawer'
import * as React from 'react'
import styles from '../components/lobby-drawer/lobby-drawer.styles'
import { colors } from '../theme'
import { LobbyDrawerContent } from '../components'
import { LobbyHomeScreen } from '../screens'

const Drawer = createDrawerNavigator()

interface LobbyDrawerProps {}

export const LobbyDrawer: React.FunctionComponent<LobbyDrawerProps> = () => {
  return (
    <Drawer.Navigator
      drawerStyle={styles.DrawerStyle}
      drawerContentOptions={{
        activeTintColor: colors.palette.pinkE9,
        labelStyle: styles.LabelStyle,
      }}
      drawerContent={props => <LobbyDrawerContent />}
    >
      <Drawer.Screen name="lobby-drawer" component={LobbyHomeScreen}/>
    </Drawer.Navigator>
  )
}
