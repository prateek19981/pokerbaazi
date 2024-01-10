import * as React from 'react'
import { IconFooterTab } from '../icon-footer-tab/icon-footer-tab'
import { TabBarIconNps } from '../tab-bar-icon-nps/tab-bar-icon-nps'
import { FooterTabsMain, FooterTabsSchool, TabItem } from '@constants'
import { TabBarIconFreeGames } from '../tab-bar-icon-free-games/tab-bar-icon-free-games'
import { memo } from 'react'

interface TabBarIconProps {
  tabItem: TabItem
  focused: boolean
}

const TabBarIconComponent: React.FunctionComponent<TabBarIconProps> = (props) => {
  const { tabItem, focused } = props

  switch (tabItem.key) {
    case FooterTabsMain.NpsHomeScreen.key:
      return <TabBarIconNps />
    case FooterTabsSchool.PracticeGames.key:
      return <TabBarIconFreeGames focused={focused}/>
    case FooterTabsMain.Home.key:
    case FooterTabsMain.Cashier.key:
    case FooterTabsMain.More.key:
    case FooterTabsMain.PokerTV.key:
      return <IconFooterTab tabItem={tabItem} focused={focused} isLottie={true} />
    default:
      return <IconFooterTab tabItem={tabItem} focused={focused} />
  }
}

export const TabBarIcon = memo(TabBarIconComponent)
