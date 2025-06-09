import { useStores } from '@models'
import { observer } from 'mobx-react-lite'
import React, { useState, JSX, useEffect, useCallback } from 'react'
import { MyTicketsFilter } from '..'
import { styles } from './past-tickets.styles'
import { EmptyComponent } from '../../../my-ticket-details-v2/components'
import { CustomFastText, CustomShimmerPlaceholder, CustomTicketCard, CustomView, FilterSearchInput, ReanimatedFlatList } from '@components'
import { MY_TICKETS_FILTER_TYPE, PAST_TICKET_TYPE, MY_TICKETS_ACTIVE_TAB, MyTicketsGroupTicketType, MyTicketsOpenFilterType } from '@constants'
import { DATE_FORMAT, getFormattedDate, TicketListType } from '@services'
import { useAnimatedScrollHandler } from 'react-native-reanimated'
import { useScroll } from '../../hooks/scroll-context'
import { useFocusEffect, useIsFocused } from '@react-navigation/native'
import { TRACK_EVENTS, trackEventCleverTap } from '@utils'
import { Keyboard } from 'react-native'
import { translate } from '@translate'
interface PastTicketProps {
  route: {
    params: {
      openTicketHistoryModal: (item: MyTicketsGroupTicketType) => void
      openFilterModal: (type: MyTicketsOpenFilterType) => void
    }
  }
}

export const TabPastTickets: React.FunctionComponent<PastTicketProps> = observer(({ route }) => {
  const { openTicketHistoryModal, openFilterModal } = route?.params || {}

  const store = useStores()
  const { activeTickets, setActiveTab, pastFilteredTickets, pastTickets } = store.UserTicketsV2Store || {}
  const [ loading, setLoading ] = useState(true)
  const { scrollY } = useScroll()
  const isFocused = useIsFocused()

  useEffect(() => {
    if (isFocused) {
      setActiveTab(MY_TICKETS_ACTIVE_TAB.PAST)
    }
  }, [isFocused])

  const onScroll = useAnimatedScrollHandler({
    onScroll: (event) => {
      scrollY.value = event.contentOffset.y
    }
  })

  const handleSearch = (text: string): void => {
    trackEventCleverTap(TRACK_EVENTS.MY_TICKETS_SEARCH_CLICKED, store.AuthStore)
    store.UserTicketsV2Store.setPastFilters({ [MY_TICKETS_FILTER_TYPE.SEARCH_TEXT]: text || '' })
  }

  const ItemSeparator = (): JSX.Element => <CustomView style={styles.Separator} />

  const ListEmptyComponent = (): JSX.Element => (

    <CustomView style={styles.EmptyView}>
      <CustomFastText style={styles.NoResults}>{translate('myTickets.noResultsFound')}</CustomFastText>
    </CustomView>

  )

  const renderItem = useCallback(({ item, index }: { item: MyTicketsGroupTicketType; index: number }) => (
    <CustomTicketCard key={index} {...item} ticketStatus={TicketListType.PAST} onNavigate={() => {
      trackEventCleverTap(TRACK_EVENTS.MY_TICKETS_CARD_CLICKED, store.AuthStore, {
        tournament_name: item?.title,
        tab: 'Past',
        buy_in: item?.ticketAmount,
        expiry_time: getFormattedDate(item?.ticketExpiryTimestamp, DATE_FORMAT.DD_MMMM_YYYY_h_mm_A),
        refundable: item?.isRefundable,
        is_group_ticket: item?.isGroupTicket
      })
      openTicketHistoryModal(item)
    }} />
  ), [])

  useFocusEffect(
    useCallback(() => {
      (async (): Promise<void> => {
        await store.UserTicketsV2Store.getPastTickets()
        setLoading(false)
      })()
    }, [])
  )

  if (loading) {
    return <CustomShimmerPlaceholder count={7} style={styles.ShimmerPlaceholder} containerStyle={styles.ShimmerPlaceholderContainer} />
  }

  return (
    <CustomView style={styles.Container}>
      {
        pastTickets.length
          ? (
            <>
              <MyTicketsFilter
                filters={PAST_TICKET_TYPE}
                type={MyTicketsOpenFilterType.PAST}
                openFilters={() => {
                  Keyboard.dismiss()
                  openFilterModal(MyTicketsOpenFilterType.PAST)
                }}
              />
              <FilterSearchInput onSearchFilter={handleSearch} placeholder={'Search Tickets'} />
            </>
          )
          : null
      }
      <CustomView style={styles.ListContainer}>
        {pastTickets?.length
          ? (
            <ReanimatedFlatList
              data={pastFilteredTickets}
              renderItem={renderItem}
              onScroll={onScroll}
              keyExtractor={(item) => `ticket-${item.ticketGroupId}`}
              contentContainerStyle={styles.List}
              showsVerticalScrollIndicator={false}
              ItemSeparatorComponent={ItemSeparator}
              ListEmptyComponent={ListEmptyComponent}
              scrollEnabled={true}
              scrollEventThrottle={16}
            />
          )
          : (
            <EmptyComponent title={translate('myTickets.noPastTickets')} subTitle={translate('myTickets.noPastTicketsDesc')} showNavigationOptions={!activeTickets?.length} />
          )}

      </CustomView>
    </CustomView>
  )
})

TabPastTickets.displayName = 'TabPastTickets'
