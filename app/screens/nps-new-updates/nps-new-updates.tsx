import React from 'react'
import { observer } from 'mobx-react-lite'
import {
  CustomText,
  CustomView,
  ScreenHeader
} from '@components'
import { styles } from './nps-new-updates.styles'
import { createMaterialTopTabNavigator, MaterialTopTabNavigationOptions } from '@react-navigation/material-top-tabs'
import { NPSNewUpdatesVideoList } from './components/nps-new-updates-videos'
import { NPSNewUpdatesBlogList } from './components/nps-new-updates-blogs'

interface NPSNewUpdatesProps {
  route?: {
    params?: {
      defaultTab?: string
      subSeriesId?: number
    }
  }
}

export const NPSNewUpdates = observer((props: NPSNewUpdatesProps) => {
  const defaultTab = props?.route?.params?.defaultTab || 'NPSBlogs'
  const NewUpdateTabs = createMaterialTopTabNavigator()

  const TabBarOptions: MaterialTopTabNavigationOptions = {
    tabBarAllowFontScaling: true,
    tabBarShowLabel: true,
    tabBarIndicatorContainerStyle: styles.TabBarIndicatorContainerStyle,
    tabBarStyle: styles.TabBarStyle,
    tabBarIndicatorStyle: styles.TabBarIndicatorStyle,
    lazy: true,
  }

  const tabs: any[] = [
    { name: 'NPSBlogs', label: 'Blogs', component: NPSNewUpdatesBlogList },
    { name: 'NPSVideos', label: 'Videos', component: NPSNewUpdatesVideoList, initialParams: {subSeriesId: props?.route?.params?.subSeriesId}},
  ]

  const TabBarLabel = ({ focused, label }) => (
    <CustomView style={styles.TabBarLabelContainer}>
      <CustomText style={
        focused
          ? styles.TabBarLabelFocused
          : styles.TabBarLabel
      }>{label}</CustomText>
    </CustomView>

  )

  return (
    <CustomView style={styles.Container}>
      <ScreenHeader title={'New Updates'} containerStyle={styles.HeaderContainer} titleStyle={styles.HeaderTitle}/>
      <NewUpdateTabs.Navigator
        screenOptions={TabBarOptions}
        initialRouteName={defaultTab}
        sceneContainerStyle={styles.SceneContainerStyle}
      >
        {tabs.map((tab) => (
          <NewUpdateTabs.Screen
            key={tab.name}
            options={{
              tabBarLabel: ({ focused }) => (
                <TabBarLabel focused={focused} label={tab.label}/>
              ),
            }}
            {...tab}
          />)
        )}
      </NewUpdateTabs.Navigator>
    </CustomView>
  )
})
