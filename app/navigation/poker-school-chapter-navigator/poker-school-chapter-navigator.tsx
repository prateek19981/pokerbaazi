import React from 'react'
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs'

import { colors } from '@theme'
import { styles } from './poker-school-chapter-navigator.styles'
import { Device } from '@utils'

import { ChapterDetailsTabs } from '@constants'
import { PokerSchoolTabQuizList, PokerSchoolTabVideoList } from '../../screens/poker-school-chapter/components'

const Tab = createMaterialTopTabNavigator()

export interface SchoolChapterNavigatorProps {
  tabs: any
}

export const PokerSchoolChapterNavigator: React.FunctionComponent<SchoolChapterNavigatorProps> = (props) => {

  const { tabs } = props

  return (
    <Tab.Navigator
      screenOptions={{
        lazy: true,
        tabBarIndicatorStyle: styles.IndicatorStyle,
        tabBarActiveTintColor: colors.palette.blue04,
        tabBarInactiveTintColor: colors.palette.black,
        tabBarLabelStyle: styles.LabelStyle,
        tabBarPressColor: colors.palette.transparent,
        tabBarBounces: true,
        tabBarScrollEnabled: true,
        tabBarItemStyle: { ...styles.TabBarContentContainerStyle, width: tabs.length > 1 ? (((Device.screenWidth) / 2) - 17.5) : ((Device.screenWidth) - 35) }
      }}
    >
      {tabs.map(tab => {
        if (tab.name === ChapterDetailsTabs.VIDEOS) tab = { ...tab, component: PokerSchoolTabVideoList }
        if (tab.name === ChapterDetailsTabs.QUIZ) tab = { ...tab, component: PokerSchoolTabQuizList }
        return <Tab.Screen key={tab.name} {...tab} />
      })}
    </Tab.Navigator>
  )
}
