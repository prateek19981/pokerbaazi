import React, { FC, useEffect, useRef } from 'react'
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs'
import { Device, trackEventCleverTap, TRACK_EVENTS } from '@utils'
import { myTicketsNavStyles, viewStyles } from './my-tickets-navigator.styles'
import { MyTicketsOpenFilterType, TicketDetailsParams, MyTicketsGroupTicketType, MY_TICKETS_MAX_BAR_HEIGHT, MyTicketsTabName } from '@constants'
import { useAnimatedScrollHandler, useSharedValue, withTiming } from 'react-native-reanimated'
import { TabPastTickets, TabActiveTickets } from '../../screens/my-tickets/components'
import { TabTicketsHistory, TabTicketsDetails } from '../../screens/my-ticket-details-v2/components'
import { useTheme } from '@theme'
import { useStores, RootStore } from '@models'
import { CustomFastText, CustomView, Icon, TooltipRef, Tooltip } from '@components'
import { View } from 'react-native'
import { observer } from 'mobx-react-lite'
import { translate } from '@translate'
import { IMyTicketsRef, MyTicketsTabBar, ITabBarLogicalRef, TabBarLogical } from './components'

const Tab = createMaterialTopTabNavigator()

export enum NavigatorVariant {
  MAIN = 'main',
  DETAILS = 'details'
}

export interface IMyTicketsTabs {
  name: MyTicketsTabName
  component: FC<any>
  label: string
}

interface MyTicketsNavigatorProps {
  variant?: NavigatorVariant
  ticketGroupId?: number | string
  openRefundModal?: (data: TicketDetailsParams) => void
  openFilterModal?: (type: MyTicketsOpenFilterType) => void
  openTicketHistoryModal?: (item: MyTicketsGroupTicketType) => void
  state?: boolean
  tabs: IMyTicketsTabs[]
}

interface MyTicketsDetailsTabsProps {
  ticketGroupId?: number | string
  openRefundModal?: (data: TicketDetailsParams) => void
}

interface MyTicketMainTabProps {
  openFilterModal?: (type: MyTicketsOpenFilterType) => void
  openTicketHistoryModal?: (item: MyTicketsGroupTicketType) => void
  tabs: IMyTicketsTabs[]
}

const onTabChangeListener = (eventName: string, tabName: string, store: RootStore): void => {
  if (tabName === 'History') {
    store.UserTicketsV2Store.updateTicketHistoryNudge(false)
    store.UserTicketsV2Store.updateTicketHistoryBadge(false)
  }
  trackEventCleverTap(eventName, store.AuthStore, {
    tab_name: tabName
  })
}

export const MyTicketsTabs: IMyTicketsTabs[] = [
  {
    name: MyTicketsTabName.ActiveTicketsTab,
    label: MyTicketsTabName.ActiveTicketsTab,
    component: TabActiveTickets
  },
  {
    name: MyTicketsTabName.PastTicketsTab,
    label: MyTicketsTabName.PastTicketsTab,
    component: TabPastTickets
  }
]

const customClampNumber = (value: number, min: number, max: number): number => {
  'worklet'
  return Math.min(Math.max(value, min), max)
}

const TicketsMainTabs = ({ openFilterModal, openTicketHistoryModal, tabs }: MyTicketMainTabProps): React.ReactElement => {
  const scrollY = useSharedValue<number>(0)

  const onScrollListener = useAnimatedScrollHandler(({ contentOffset: { y } }) => {
    scrollY.value = customClampNumber(y, 0, MY_TICKETS_MAX_BAR_HEIGHT)
  })

  const tabBarRef = useRef<IMyTicketsRef | null>(null)
  const tabBarLogicalRef = useRef<ITabBarLogicalRef | null>(null)

  const onTabBarPress = useRef((routeName: MyTicketsTabName): void => {
    tabBarLogicalRef.current?.onPress(routeName)
    scrollY.value = withTiming(0, { duration: 200 })
  }).current

  return (
    <>
      <Tab.Navigator
        tabBar={(tabBarProps) => (
          <TabBarLogical
            ref={tabBarLogicalRef}
            setSelectedIndex={tabBarRef.current?.setSelectedIndex}
            {...tabBarProps}
          />
        )}
        initialLayout={viewStyles.InitialLayout}
        screenOptions={{ lazy: false }}
        initialRouteName={tabs[0]?.label}
      >
        {
          tabs?.map(({ name, component: Screen }) => (
            <Tab.Screen
              key={name}
              name={name}
            >
              {(screenProps) => (
                <Screen
                  {...screenProps}
                  openFilterModal={openFilterModal}
                  openTicketHistoryModal={openTicketHistoryModal}
                  onScrollListener={onScrollListener}
                  scrollY={scrollY}
                />
              )}
            </Tab.Screen>
          ))
        }
      </Tab.Navigator>
      <MyTicketsTabBar
        initialTab={tabs[0]?.name}
        onPress={onTabBarPress}
        ref={tabBarRef}
        scrollY={scrollY}
        tabs={tabs}
      />
    </>
  )
}

const TicketsDetailsTabs = observer(({ ticketGroupId, openRefundModal }: MyTicketsDetailsTabsProps): React.ReactElement => {
  const { colors } = useTheme()
  const store = useStores()
  const { myTicketsConfig } = store.AppStaticConfigStore
  const topTabBarScreenOptions = myTicketsNavStyles(colors, true, 2)

  const { showTicketHistoryBadge, ticketHistoryNudgeCount, showTicketHistoryNudge } = store.UserTicketsV2Store
  const tooltipRef = useRef<TooltipRef>(null)

  const showNudge = (ticketHistoryNudgeCount < myTicketsConfig?.maxTicketHistoryNudgeCount) && showTicketHistoryNudge

  useEffect(() => {
    if (showNudge) {
      tooltipRef.current?.toggleTooltip()
    }
  }, [showNudge])

  const closeHistoryDescriptionModal = (): void => {
    store.UserTicketsV2Store.updateTicketHistoryNudgeCount()
    store.UserTicketsV2Store.updateTicketHistoryNudge(false)
  }

  return (
    <Tab.Navigator
      screenOptions={{
        ...topTabBarScreenOptions,
        tabBarLabel: ({ focused, children }) => (
          <CustomFastText style={[viewStyles.TabText, focused && viewStyles.ActiveTabText]}>{children}</CustomFastText>
        )
      }}
      initialLayout={{ width: Device.screenWidth, height: 100 }}
      sceneContainerStyle={{ backgroundColor: colors.screenBackgroundColorLow }}
    >
      <Tab.Screen name="Ticket" component={TabTicketsDetails} initialParams={{ ticketGroupId, openRefundModal }} listeners={{ tabPress: () => onTabChangeListener(TRACK_EVENTS.MY_TICKETS_DETAILS_TAB_CLICKED, 'Ticket', store), swipeEnd: () =>  onTabChangeListener(TRACK_EVENTS.MY_TICKETS_DETAILS_TAB_CLICKED, 'Ticket', store) }} />
      <Tab.Screen name="History" component={TabTicketsHistory} initialParams={{ ticketGroupId }}  options={{
        tabBarLabel: ({ focused }) => (
          <CustomView style={[viewStyles.HistoryTab, focused && viewStyles.ActiveTabText]}>
            <CustomFastText style={[viewStyles.TabText, focused && viewStyles.ActiveTabText]}>History</CustomFastText>
            <CustomView>
              <Tooltip
                ref={tooltipRef}
                backgroundColor={colors.palette.white}
                skipAndroidStatusBar={true}
                pointerColor={colors.palette.white}
                overlayColor={colors.palette.transparent}
                width={200}
                height={50}
                withPointer={true}
                containerStyle={viewStyles.HistoryDescriptionContainer}
                toggleOnPress={true}
                onClose={closeHistoryDescriptionModal}
                popover={
                  <View style={viewStyles.HistoryDescriptionView}>
                    <CustomFastText style={viewStyles.HistoryDescriptionText}>{translate('myTickets.nudgeDescription')}</CustomFastText>
                    <Icon name={'header-cross-filled'} size={12} color={colors.palette.greyA6A} style={viewStyles.CrossIcon} />
                  </View>
                }
              >
                {showTicketHistoryBadge ?
                  <CustomView style={viewStyles.TabBadgeContainer}>
                    <CustomFastText style={viewStyles.TabBadge}>1</CustomFastText>
                  </CustomView>
                  : null}
              </Tooltip>
            </CustomView>

          </CustomView>
        )
      }} listeners={{ tabPress: () => onTabChangeListener(TRACK_EVENTS.MY_TICKETS_DETAILS_TAB_CLICKED, 'History', store), swipeEnd: () =>  onTabChangeListener(TRACK_EVENTS.MY_TICKETS_DETAILS_TAB_CLICKED, 'History', store) }}  />
    </Tab.Navigator>
  )
})

export const MyTicketsNavigator: React.FC<MyTicketsNavigatorProps> = observer((props) => {
  const {
    variant = NavigatorVariant.MAIN,
    ticketGroupId,
    openRefundModal,
    openFilterModal,
    openTicketHistoryModal,
    tabs,
    state = false
  } = props

  const customRef = React.useRef<View>(null)

  useEffect(() => {
    if (state) {
      customRef?.current?.setNativeProps({ zIndex: 10 })
    }
  }, [state])

  return (
    <CustomView style={viewStyles.Container} ref={customRef}>
      {
        variant === NavigatorVariant.MAIN
          ? <TicketsMainTabs openFilterModal={openFilterModal} openTicketHistoryModal={openTicketHistoryModal} tabs={tabs}/>
          : <TicketsDetailsTabs ticketGroupId={ticketGroupId} openRefundModal={openRefundModal}/>
      }
    </CustomView>
  )
})

MyTicketsNavigator.displayName = 'MyTicketsNavigator'
