import React from 'react'
import { CustomView, CustomFastText } from '@components'
import { MaterialTopTabNavigationOptions, createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs'
import { AI_TOP_TAB_LABEL, AI_TOP_TAB_NAMES, MAX_UNREAD_COUNT_FOR_TABS } from '@constants'
import { styles } from './app-inbox-navigator.styles'
import { AppInboxTabs, AppInboxTabsProps } from '@screens'
import { useStores } from '@models'
import { observer } from 'mobx-react-lite'

export interface AINavigatorProps {}
export interface BadgeProps { value: string }
export type AppInboxTabType = { name: AI_TOP_TAB_NAMES; label: AI_TOP_TAB_LABEL; component: React.FC<AppInboxTabsProps> }
export interface TabBarLabelProps { focused: boolean, tabLabel:AI_TOP_TAB_LABEL}

const Badge = React.memo((props: BadgeProps) => {
  return props.value ? (
    <CustomView style={styles.BadgeContainer}>
      <CustomFastText style={styles.UnreadValue}>{props.value}</CustomFastText>
    </CustomView>
  ) : <CustomView style={styles.BadgeContainerEmpty}/>
})

const TabBarLabel: React.FC<TabBarLabelProps> = observer((props) => {
  const { focused, tabLabel } = props

  const stores = useStores()
  const { promotionUnreadCount = 0, myInboxUnreadCount = 0, updatesUnreadCount = 0 } = stores.AppInboxStore
  const unreadCount = {
    [AI_TOP_TAB_LABEL.PROMOTIONS]: promotionUnreadCount > MAX_UNREAD_COUNT_FOR_TABS ? `${MAX_UNREAD_COUNT_FOR_TABS}+` : promotionUnreadCount || '',
    [AI_TOP_TAB_LABEL.MY_INBOX]: myInboxUnreadCount > MAX_UNREAD_COUNT_FOR_TABS ? `${MAX_UNREAD_COUNT_FOR_TABS}+` : myInboxUnreadCount || '',
    [AI_TOP_TAB_LABEL.UPDATES]: updatesUnreadCount > MAX_UNREAD_COUNT_FOR_TABS ? `${MAX_UNREAD_COUNT_FOR_TABS}+` : updatesUnreadCount || '',
  }

  return (
    <CustomView style={styles.TabbarLabelContainer}>
      <CustomFastText style={
        focused
          ? styles.TabbarLabelFocused
          : styles.TabbarLabelNotFocused
        }>{tabLabel}</CustomFastText>
      <Badge value={unreadCount[tabLabel]}/>
    </CustomView>
  )
})

const TabBarOptions: MaterialTopTabNavigationOptions = {
  tabBarAllowFontScaling: false,
  tabBarShowLabel: true,
  tabBarIndicatorContainerStyle: styles.TabBarIndicatorContainerStyle,
  tabBarStyle: styles.TabBarStyle,
  tabBarIndicatorStyle: styles.TabBarIndicatorStyle,
  lazy: true,
}

const tabs: AppInboxTabType[] = [
  { name: AI_TOP_TAB_NAMES.PROMOTIONS, label: AI_TOP_TAB_LABEL.PROMOTIONS, component: AppInboxTabs },
  { name: AI_TOP_TAB_NAMES.MY_INBOX, label: AI_TOP_TAB_LABEL.MY_INBOX, component: AppInboxTabs },
  { name: AI_TOP_TAB_NAMES.UPDATES, label: AI_TOP_TAB_LABEL.UPDATES, component: AppInboxTabs },
]

const AppInboxTopTabs = createMaterialTopTabNavigator()

export const AppInboxNavigator: React.FC<AINavigatorProps> = () => {

  return (
    <AppInboxTopTabs.Navigator
      screenOptions={TabBarOptions}
      initialRouteName={AI_TOP_TAB_NAMES.PROMOTIONS}
      initialLayout={styles.InitialLayout}
    >
      {tabs.map((tab) => (
        <AppInboxTopTabs.Screen
          key={tab.name}
          options={{
            tabBarTestID: tab.name,
            tabBarLabel: ({ focused }) => (
              <TabBarLabel focused={focused} tabLabel={tab.label}/>
            )
          }}
          initialParams={{
            tabLabel: tab.label
          }}
          {...tab}
        />
      ))}
    </AppInboxTopTabs.Navigator>
  )
}
