import * as React from 'react'
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs'
import { colors } from '@theme'
import { styles } from './school-chapter-navigator.syles'
import { observer } from 'mobx-react-lite'
import { VideoList } from '../../poker-school/screens/school-course/school-chapter/video-list/video-list'
import { QuizList } from '../../poker-school/screens/school-course/school-chapter/quiz-list/quiz-list'

const Tab = createMaterialTopTabNavigator()

export interface SchoolChapterNavigatorProps {}

const tabs: any[] = [
  { name: 'VIDEOS', component: VideoList, },
  { name: 'QUIZ', component: QuizList, },
]

export const SchoolChapterNavigator: React.FunctionComponent<SchoolChapterNavigatorProps> = observer((props) => {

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
