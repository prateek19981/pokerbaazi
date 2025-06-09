import { useFocusEffect, useIsFocused, useNavigation } from '@react-navigation/native'
import React, { useState, JSX, useCallback, useMemo, useEffect, useRef } from 'react'
import {
  CustomView,
  CustomText,
  CustomImage,
  CustomTicketCard,
  FilterSearchInput,
  CustomReanimatedLinearGradient,
  CustomShimmerPlaceholder,
  ReanimatedFlatList,
  CustomFastText
} from '@components'
import { colors } from '@theme'
import { getImage } from '@assets'
import { useStores } from '@models'
import { DATE_FORMAT, getFormattedDate, TicketListType } from '@services'
import { styles } from './active-tickets.styles'
import { MyTicketsFilter } from '../my-tickets-filter'
import { EmptyComponent } from '../../../my-ticket-details-v2/components'
import { MY_TICKETS_FILTER_TYPE, MY_TICKETS_SECTION_TYPE, MY_TICKETS_ACTIVE_TAB, MyTicketsActiveTicketGroup, MY_TICKETS_FILTER_TICKET_TYPE, MyTicketsOpenFilterType } from '@constants'
import { observer } from 'mobx-react-lite'
import { useAnimatedScrollHandler } from 'react-native-reanimated'
import { useScroll } from '../../hooks/scroll-context'
import { FlatList, Keyboard } from 'react-native'
import { TRACK_EVENTS, trackEventCleverTap } from '@utils'
import { translate } from '@translate'
export interface FilterType {
  key: string
  title: string
}

export interface ActiveTicketProps {
  route: {
    params: {
      openFilterModal: (type: MyTicketsOpenFilterType) => void
    }
  }
}

const GRADIENT_START = { x: 0, y: 0 }
const GRADIENT_END = { x: 1, y: 0 }
const OTHER_CONTAINER_GRADIENT_COLORS = [colors.palette.blueF4, colors.palette.blueF4F]
const EXPIRE_SOON_GRADIENT_COLORS = [colors.palette.redFAF3, colors.palette.redFAF300]

export const TabActiveTickets: React.FunctionComponent<ActiveTicketProps> = observer(({ route }) => {
  const { openFilterModal } = route?.params || {}
  const store = useStores()
  const { setActiveTicketDetailId, setActiveTab, activeFilteredTickets, activeTickets } = store.UserTicketsV2Store || {}
  const navigation = useNavigation()
  const isFocused = useIsFocused()
  const [loading, setLoading] = useState(true)
  const { scrollY } = useScroll()
  const listRef = useRef<FlatList>(null)

  useEffect(() => {
    if (isFocused) {
      setActiveTab(MY_TICKETS_ACTIVE_TAB.CURRENT)
    }
  }, [isFocused])

  const onPress = (item: MyTicketsActiveTicketGroup): void => {
    trackEventCleverTap(TRACK_EVENTS.MY_TICKETS_CARD_CLICKED, store.AuthStore, {
      tournament_name: item?.title,
      tab: 'Active',
      buy_in: item?.ticketAmount,
      expiry_time: getFormattedDate(item?.ticketExpiryTimestamp, DATE_FORMAT.DD_MMMM_YYYY_h_mm_A),
      refundable: item?.isRefundable,
      is_group_ticket: item?.isGroupTicket
    })
    setActiveTicketDetailId(true)
    navigation.navigate('MyTicketDetails', {
      ticketGroupId: item.ticketGroupId
    })
  }

  const onScroll = useAnimatedScrollHandler({
    onScroll: (event) => {
      scrollY.value = event.contentOffset.y
    }
  })

  const handleSearch = (text: string): void => {
    trackEventCleverTap(TRACK_EVENTS.MY_TICKETS_SEARCH_CLICKED, store.AuthStore)
    store.UserTicketsV2Store.setActiveFilters({ [MY_TICKETS_FILTER_TYPE.SEARCH_TEXT]: text || '' })
  }

  const renderItem = useCallback(({ item, index }: { item: MyTicketsActiveTicketGroup; index: number }) => {
    const isExpireSoon = item?.type === MY_TICKETS_SECTION_TYPE.EXPIRE_SOON
    const isOtherTourney = item?.type === MY_TICKETS_SECTION_TYPE.OTHER_TOURNEY

    return isExpireSoon || isOtherTourney
      ? (
        <CustomReanimatedLinearGradient
          start={GRADIENT_START}
          end={GRADIENT_END}
          colors={isExpireSoon ? EXPIRE_SOON_GRADIENT_COLORS : OTHER_CONTAINER_GRADIENT_COLORS}
          style={styles.SectionContainer}
        >
          <CustomImage
            source={isExpireSoon ? getImage('image_expire_soon_section_icon') : getImage('other_ticket_section_icon')}
            style={isExpireSoon ? styles.ExpireSoonIcon : styles.OtherTourneyIcon}
            resizeMode="contain"
          />
          <CustomText style={styles.OtherTourneyText}>{isExpireSoon ? 'About to expire' : 'Other available tickets'}</CustomText>
        </CustomReanimatedLinearGradient>
      )
      : (
        <CustomView style={styles.TourneyCardWrapper}>
          <CustomTicketCard key={index} {...item} ticketStatus={TicketListType.ACTIVE} onNavigate={() => onPress(item)} />
        </CustomView>
      )
  }, [])

  const ItemSeparator = (): JSX.Element => <CustomView style={styles.Separator} />

  const ListEmptyComponent = (): JSX.Element => (
    <CustomView style={styles.EmptyView}>
      <CustomFastText style={styles.NoResults}>{translate('myTickets.noResultsFound')}</CustomFastText>
    </CustomView>
  )

  const sortedList: MyTicketsActiveTicketGroup[] = useMemo(() => {

    const baseList = Array.isArray(activeFilteredTickets) ? activeFilteredTickets : []

    const expireSoonTickets = baseList.filter((item) => item?.toExpire && !item?.type)
    const otherTourneyTickets = baseList.filter((item) => !item?.toExpire && !item?.type)

    const finalList: MyTicketsActiveTicketGroup[] = []

    if (expireSoonTickets.length) {
      finalList.push({ type: MY_TICKETS_SECTION_TYPE.EXPIRE_SOON }, ...expireSoonTickets)
    }

    if (otherTourneyTickets.length) {
      finalList.push({ type: MY_TICKETS_SECTION_TYPE.OTHER_TOURNEY }, ...otherTourneyTickets)
    }
    return finalList
  }, [activeFilteredTickets])

  useFocusEffect(
    useCallback(() => {
      (async (): Promise<void> => {
        await store.UserTicketsV2Store.getActiveTickets()
        setLoading(false)
      })()
    }, [])
  )

  if (loading) {
    return <CustomShimmerPlaceholder count={7} style={styles.ShimmerPlaceholder} containerStyle={styles.ShimmerPlaceholderContainer} />
  }

  return (
    <CustomView style={styles.Container}>
      {activeTickets?.length
        ? (
          <>
            <MyTicketsFilter filters={MY_TICKETS_FILTER_TICKET_TYPE} type={MyTicketsOpenFilterType.ACTIVE} openFilters={() => {
              Keyboard.dismiss()
              openFilterModal(MyTicketsOpenFilterType.ACTIVE)
            }} />
            <CustomView style={styles.Search}>
              <FilterSearchInput onSearchFilter={handleSearch} placeholder={'Search Tickets'} />
            </CustomView>

          </>
        )
        : null}
      <CustomView style={styles.ListContainer}>
        {activeTickets?.length
          ? (
            <ReanimatedFlatList
              ref={listRef}
              data={sortedList}
              onScroll={onScroll}
              keyExtractor={(item) => `ticket-${item.ticketGroupId}`}
              renderItem={renderItem}
              contentContainerStyle={styles.List}
              showsVerticalScrollIndicator={false}
              ItemSeparatorComponent={ItemSeparator}
              ListEmptyComponent={ListEmptyComponent}
            />
          )
          : (
            <EmptyComponent title={translate('myTickets.noActiveTickets')} subTitle={translate('myTickets.noPastTicketsDesc')} showNavigationOptions={true} />
          )}
      </CustomView>
    </CustomView>
  )
})

TabActiveTickets.displayName = 'TabActiveTickets'
