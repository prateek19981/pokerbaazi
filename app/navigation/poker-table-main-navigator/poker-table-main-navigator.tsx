import * as React from 'react'
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs'
import { styles } from './poker-table-main-navigator.styles'
import { PokerTableView } from '../../models/poker-tables/poker-table-view'
import { MaterialTopTabBarProps } from '@react-navigation/material-top-tabs/lib/typescript/src/types'
import { PokerTableViewNew } from '../../models/poker-tables/poker-table-view-new'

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
