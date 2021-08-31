import React from 'react'
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs'
import { observer } from 'mobx-react-lite'

import { colors } from '@theme'

import { PokerSchoolQuizList } from '../../screens/poker-school-quiz-list/poker-school-quiz-list'
import { PokerSchoolVideoList } from '../../screens/poker-school-video-list/poker-school-video-list'

import { styles } from './poker-school-chapter-navigator.styles'

const Tab = createMaterialTopTabNavigator()

export interface SchoolChapterNavigatorProps {}

const tabs: any[] = [
  { name: 'VIDEOS', component: PokerSchoolVideoList, },
  { name: 'QUIZ', component: PokerSchoolQuizList, },
]

export const PokerSchoolChapterNavigator: React.FunctionComponent<SchoolChapterNavigatorProps> = observer(() => {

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
        tabBarItemStyle: styles.TabBarContentContainerStyle
      }}
    >

      {tabs.map((tab) => (
        <Tab.Screen key={tab.name} {...tab} />
      ))}
    </Tab.Navigator>
  )
})
