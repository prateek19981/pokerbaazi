import { useStores } from '@models'
import { observer } from 'mobx-react-lite'
import React, { useState, JSX, useCallback, useRef, useEffect } from 'react'
import { MyTicketsFilter } from '..'
import { styles } from './past-tickets.styles'
import { EmptyComponent } from '../../../my-ticket-details-v2/components'
import {
  CustomFastText,
  CustomImage,
  CustomShimmerPlaceholder,
  CustomTicketCard,
  CustomView,
  FilterSearchInput,
  ReanimatedFlatList
} from '@components'
import {
  MY_TICKETS_FILTER_TYPE,
  PAST_TICKET_TYPE,
  MyTicketsGroupTicketType,
  MyTicketsOpenFilterType,
  HEADER_HEIGHT,
  MY_TICKETS_MAX_BAR_HEIGHT
} from '@constants'
import { DATE_FORMAT, getFormattedDate, TicketListType } from '@services'
import { useFocusEffect, useIsFocused } from '@react-navigation/native'
import { TRACK_EVENTS, trackEventCleverTap } from '@utils'
import {  Keyboard, NativeScrollEvent, NativeSyntheticEvent } from 'react-native'
import { translate } from '@translate'
import Reanimated, { SharedValue, useAnimatedStyle, withTiming } from 'react-native-reanimated'
import { getImage } from '@assets'
import { useRoute } from '@react-navigation/native'

interface PastTicketProps {
  openTicketHistoryModal: (item: MyTicketsGroupTicketType) => void
  openFilterModal: (type: MyTicketsOpenFilterType) => void
  onScrollListener: (e: NativeSyntheticEvent<NativeScrollEvent>) => void
  scrollY: SharedValue<number>
}

export const TabPastTickets: React.FunctionComponent<PastTicketProps> = observer((props) => {
  const { openTicketHistoryModal, openFilterModal, onScrollListener, scrollY } = props
  const route = useRoute()
  const resetScroll = (route.params as { resetScroll?: boolean })?.resetScroll ?? false

  const store = useStores()
  const { activeTickets, pastFilteredTickets, pastTickets } = store.UserTicketsV2Store || {}

  const [loading, setLoading] = useState(true)
  const listRef = useRef<any>(null)

  const handleSearch = (text: string): void => {
    trackEventCleverTap(TRACK_EVENTS.MY_TICKETS_SEARCH_CLICKED, store.AuthStore)
    store.UserTicketsV2Store.setPastFilters({
      [MY_TICKETS_FILTER_TYPE.SEARCH_TEXT]: text || ''
    })
  }

  const isFocused = useIsFocused()

  useEffect(() => {
    if (resetScroll || isFocused) {
      scrollY.value = withTiming(0, { duration: 200 })
    }
  }, [resetScroll, isFocused])

  const ItemSeparator = (): JSX.Element => <CustomView style={styles.Separator} />

  const ListEmptyComponent = (): JSX.Element => (
    <CustomView style={styles.EmptyView}>
      <CustomImage source={getImage('image_empty_section')} resizeMode="contain" style={styles.TicketImage} />
      <CustomFastText style={styles.NoResults}>{translate('myTickets.noResultsFound')}</CustomFastText>
    </CustomView>
  )

  const renderItem = useCallback(
    ({ item, index }: { item: MyTicketsGroupTicketType; index: number }) => (
      <CustomTicketCard
        key={`${index}-${item?.title}`}
        {...item}
        ticketStatus={TicketListType.PAST}
        onNavigate={() => {
          trackEventCleverTap(TRACK_EVENTS.MY_TICKETS_CARD_CLICKED, store.AuthStore, {
            tournament_name: item?.title,
            tab: 'Past',
            buy_in: item?.ticketAmount,
            expiry_time: getFormattedDate(item?.ticketExpiryTimestamp, DATE_FORMAT.DD_MMMM_YYYY_h_mm_A),
            refundable: item?.isRefundable,
            is_group_ticket: item?.isGroupTicket
          })
          openTicketHistoryModal(item)
        }}
      />
    ),
    []
  )

  useFocusEffect(
    useCallback(() => {
      (async (): Promise<void> => {
        await store.UserTicketsV2Store.getPastTickets()
        setLoading(false)
      })()
    }, [])
  )

  const translateStyle = useAnimatedStyle(() => {
    const clampedScroll = Math.min(Math.max(scrollY.value || 0, 0), MY_TICKETS_MAX_BAR_HEIGHT - HEADER_HEIGHT)
    return {
      transform: [{ translateY: -clampedScroll }]
    }
  })

  if (loading && !pastTickets?.length) {
    return (
      <CustomShimmerPlaceholder
        count={7}
        style={styles.ShimmerPlaceholder}
        containerStyle={styles.ShimmerPlaceholderContainer}
      />
    )
  }

  return (
    <CustomView style={styles.Container}>
      {pastTickets?.length > 0  && (
        <Reanimated.View style={[translateStyle, styles.FilterAndSearch]}>
          <MyTicketsFilter
            filters={PAST_TICKET_TYPE}
            type={MyTicketsOpenFilterType.PAST}
            openFilters={() => {
              Keyboard.dismiss()
              openFilterModal(MyTicketsOpenFilterType.PAST)
            }}
          />
          <FilterSearchInput onSearchFilter={handleSearch} placeholder={'Search Tickets'} />
        </Reanimated.View>
      )}

      <CustomView style={styles.ListContainer}>
        {pastTickets.length
          ? (
            <ReanimatedFlatList
              ref={listRef}
              data={pastFilteredTickets}
              renderItem={renderItem}
              onScroll={onScrollListener}
              contentContainerStyle={styles.List}
              showsVerticalScrollIndicator={false}
              ItemSeparatorComponent={ItemSeparator}
              ListEmptyComponent={ListEmptyComponent}
              scrollEventThrottle={16}
              decelerationRate={0.8}
              initialNumToRender={6}
              maxToRenderPerBatch={6}
              updateCellsBatchingPeriod={6}
              windowSize={2}
              keyExtractor={(item, index) => `${item?.title}-${index}`}
            />
          )
          : (
            <EmptyComponent
              title={translate('myTickets.noPastTickets')}
              subTitle={translate('myTickets.noPastTicketsDesc')}
              showNavigationOptions={!activeTickets?.length}
              viewStyle={styles.MarginTop}
            />
          )}
      </CustomView>
    </CustomView>
  )
})

TabPastTickets.displayName = 'TabPastTickets'
