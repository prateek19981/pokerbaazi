import React from 'react'
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs'
import { MaterialTopTabBarProps } from '@react-navigation/material-top-tabs/lib/typescript/src/types'

import { PokerTableView } from '../../models/poker-tables/poker-table-view'
import { PokerTableViewNew } from '../../models/poker-tables/poker-table-view-new'

import { styles } from './poker-table-main-navigator.styles'

const Tab = createMaterialTopTabNavigator()

export interface PokerTableMainTopNavigatorProps {
    tabs: PokerTableView[] | PokerTableViewNew[];
    tabBar: (props: MaterialTopTabBarProps) => React.ReactNode;
    renderTable: (tableIndex: number) => React.ReactNode;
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
