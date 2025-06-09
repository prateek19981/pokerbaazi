import React, { useEffect, useRef } from 'react'
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs'
import { Device, trackEventCleverTap, TRACK_EVENTS } from '@utils'
import { myTicketsNavStyles, viewStyles } from './my-tickets-navigator.styles'
import { MyTicketsOpenFilterType, TicketDetailsParams, MyTicketsGroupTicketType, MY_TICKETS_MAX_BAR_HEIGHT, HEADER_HEIGHT } from '@constants'
import { HeaderSection } from '../../screens/my-tickets/components'
import { useScroll } from '../../screens/my-tickets/hooks/scroll-context'
import Reanimated, { useAnimatedStyle } from 'react-native-reanimated'
import { TabPastTickets, TabActiveTickets } from '../../screens/my-tickets/components'
import { TabTicketsHistory, TabTicketsDetails } from '../../screens/my-ticket-details-v2/components'
import { useTheme } from '@theme'
import { useStores, RootStore } from '@models'
import { CustomFastText, CustomView, Icon, TooltipRef, Tooltip } from '@components'
import { View } from 'react-native'
import { observer } from 'mobx-react-lite'
import { translate } from '@translate'

const Tab = createMaterialTopTabNavigator()

export enum NavigatorVariant {
  MAIN = 'main',
  DETAILS = 'details'
}

interface MyTicketsNavigatorProps {
  variant?: NavigatorVariant
  ticketGroupId?: number | string
  openRefundModal?: (data: TicketDetailsParams) => void
  openFilterModal?: (type: MyTicketsOpenFilterType) => void
  openTicketHistoryModal?: (item: MyTicketsGroupTicketType) => void
  state?: boolean
}

interface MyTicketsDetailsTabsProps {
  ticketGroupId?: number | string
  openRefundModal?: (data: TicketDetailsParams) => void
}

const onTabChangeListener = (eventName: string, tabName: string, store: RootStore): void => {
  trackEventCleverTap(eventName, store.AuthStore, {
    tab_name: tabName
  })
}

const TicketsMainTabs = ({ openFilterModal, openTicketHistoryModal }): React.ReactElement => {

  const { colors } = useTheme()
  const topTabBarScreenOptions = myTicketsNavStyles(colors, true, 2)
  const { scrollY } = useScroll()
  const store = useStores()
  const { myTicketsConfig } = store.AppStaticConfigStore

  const navigatorStyle = useAnimatedStyle(() => {
    const scroll = scrollY.value
    const clampedScroll = Math.min(Math.max(scroll, 0), MY_TICKETS_MAX_BAR_HEIGHT - HEADER_HEIGHT)

    return {
      transform: [
        { translateY: - clampedScroll }
      ]
    }
  })

  return (
    <>
      <HeaderSection scrollY={scrollY} heading={myTicketsConfig?.homeScreenCard?.title} description={myTicketsConfig?.homeScreenCard.description} />
      <Reanimated.View style={[navigatorStyle, viewStyles.Navigator]}>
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
          <Tab.Screen name="Active Tickets" component={TabActiveTickets} initialParams={{ openFilterModal }} listeners={{ tabPress: () => onTabChangeListener(TRACK_EVENTS.MY_TICKETS_TAB_CLICKED, 'Active Tickets', store), swipeEnd: () => onTabChangeListener(TRACK_EVENTS.MY_TICKETS_TAB_CLICKED, 'Active Tickets', store) }} />
          <Tab.Screen name="Past Tickets" component={TabPastTickets} initialParams={{ openFilterModal, openTicketHistoryModal }} listeners={{ tabPress: () => onTabChangeListener(TRACK_EVENTS.MY_TICKETS_TAB_CLICKED, 'Past Tickets', store), swipeEnd: () => onTabChangeListener(TRACK_EVENTS.MY_TICKETS_TAB_CLICKED, 'Past Tickets', store) }} />
        </Tab.Navigator>

        {/*<TabActiveTickets />*/}
      </Reanimated.View>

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
          ? <TicketsMainTabs openFilterModal={openFilterModal} openTicketHistoryModal={openTicketHistoryModal}/>
          : <TicketsDetailsTabs ticketGroupId={ticketGroupId} openRefundModal={openRefundModal}/>
      }
    </CustomView>
  )
})

MyTicketsNavigator.displayName = 'MyTicketsNavigator'
