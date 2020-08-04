import { createDrawerNavigator } from '@react-navigation/drawer'
import React, { useEffect, useState } from 'react'
import { colors } from '../theme'
import styles from '../screens/game-table-drawer/game-table-drawer.styles'
import { GameTableDrawerProps } from '../screens/game-table-drawer/game-table-drawer.props'
import { GameTableDrawerContent } from '../screens'

import { CarouselScreen } from '../../templates/screens'

const Drawer = createDrawerNavigator()

export const GameTableDrawer: React.FunctionComponent<GameTableDrawerProps> = () => {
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
      drawerContent={props => <GameTableDrawerContent />}
    >
      <Drawer.Screen name="game-table-drawer" component={CarouselScreen}/>
    </Drawer.Navigator>
  )
}
