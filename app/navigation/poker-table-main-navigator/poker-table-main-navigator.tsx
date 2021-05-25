import * as React from 'react'
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs'
import { styles } from './poker-table-main-navigator.styles'

const Tab = createMaterialTopTabNavigator()

export interface PokerTableMainTopNavigatorProps {
    tabs: any;
    tabBar: (arg?) => void;
    renderTable: (tableIndex) => React.ReactNode;
}

export const PokerTableMainTopNavigator: React.FunctionComponent<PokerTableMainTopNavigatorProps> = props => {
  const { tabs, tabBar, renderTable } = props

  return (

    <Tab.Navigator
      backBehavior={'none'}
      screenOptions={{ lazy: false, tabBarBounces: false }}
      sceneContainerStyle={styles.TabSceneContainerStyle}
      tabBar={tabBar}
    >
      {tabs.map((table, tableIndex) => (
        <Tab.Screen key={table.roomId} name={table.id}>
          {() => renderTable(tableIndex)}
        </Tab.Screen>
      ))}
    </Tab.Navigator>
  )
}
