import React, { forwardRef, Ref, useImperativeHandle, useRef } from 'react'
import { SharedValue } from 'react-native-reanimated'
import { IMyTicketsTabs } from '../my-tickets-navigator'
import { useStores } from '@models'
import { MyTicketsTabName } from '@constants'
import { HeaderSection } from '../../../screens/my-tickets/components'
import { IMyTicketsTabsRef, MyTicketTabs } from './my-tickets-tabs'

export interface IMyTicketsTabBarProps {
  scrollY: SharedValue<number>
  initialTab: MyTicketsTabName
  onPress?: (routeName: MyTicketsTabName) => void
  tabs: IMyTicketsTabs[]
}

export interface IMyTicketsRef {
  setSelectedIndex?: (index: number) => void
}

export const MyTicketsTabBar = forwardRef((props: IMyTicketsTabBarProps, ref: Ref<IMyTicketsRef>) => {

  const { scrollY, initialTab, onPress, tabs } = props
  const store = useStores()
  const { homeScreenCard } = store.AppStaticConfigStore?.myTicketsConfig || {}

  const tabBarTabsRef = useRef<IMyTicketsTabsRef | null>(null)

  useImperativeHandle(ref, () => ({ setSelectedIndex: tabBarTabsRef.current?.setSelectedIndex }))

  return (
    <>
      <HeaderSection scrollY={scrollY} heading={homeScreenCard?.title} description={homeScreenCard?.description} />
      <MyTicketTabs ref={tabBarTabsRef} onPress={onPress} initialTab ={initialTab} scrollY ={scrollY} tabs={tabs}/>
    </>
  )
})