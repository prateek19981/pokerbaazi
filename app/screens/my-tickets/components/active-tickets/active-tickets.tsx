import { useFocusEffect, useIsFocused, useNavigation } from '@react-navigation/native'
import React, { useState, JSX, useCallback, useMemo, useEffect, useRef } from 'react'
import {
  CustomView,
  CustomText,
  CustomImage,
  CustomTicketCard,
  FilterSearchInput,
  CustomShimmerPlaceholder,
  ReanimatedFlatList,
  CustomFastText,
  CustomLinearGradient
} from '@components'
import { colors } from '@theme'
import { getImage } from '@assets'
import { useStores } from '@models'
import { DATE_FORMAT, getFormattedDate, TicketListType } from '@services'
import { styles } from './active-tickets.styles'
import { MyTicketsFilter } from '../my-tickets-filter'
import { EmptyComponent } from '../../../my-ticket-details-v2/components'
import { MY_TICKETS_FILTER_TYPE, MY_TICKETS_SECTION_TYPE, MyTicketsActiveTicketGroup, MY_TICKETS_FILTER_TICKET_TYPE, MyTicketsOpenFilterType, MY_TICKETS_MAX_BAR_HEIGHT, HEADER_HEIGHT } from '@constants'
import { observer } from 'mobx-react-lite'
import { NativeScrollEvent, FlatList, Keyboard, NativeSyntheticEvent } from 'react-native'
import Reanimated, { SharedValue, useAnimatedStyle, withTiming } from 'react-native-reanimated'
import { TRACK_EVENTS, trackEventCleverTap } from '@utils'
import { translate } from '@translate'
export interface FilterType {
  key: string
  title: string
}

export interface ActiveTicketProps {
  openFilterModal: (type: MyTicketsOpenFilterType) => void
  onScrollListener: (e: NativeSyntheticEvent<NativeScrollEvent>) => void
  scrollY: SharedValue<number>
}

const GRADIENT_START = { x: 0, y: 0 }
const GRADIENT_END = { x: 1, y: 0 }
const OTHER_CONTAINER_GRADIENT_COLORS = [colors.palette.blueF4, colors.palette.blueF4F]
const EXPIRE_SOON_GRADIENT_COLORS = [colors.palette.redFAF3, colors.palette.redFAF300]

export const TabActiveTickets: React.FunctionComponent<ActiveTicketProps> = observer((props) => {
  const { openFilterModal, onScrollListener, scrollY } = props
  const store = useStores()
  const { setActiveTicketDetailId, activeFilteredTickets, activeTickets } = store.UserTicketsV2Store || {}
  const navigation = useNavigation()
  const [loading, setLoading] = useState(true)
  const listRef = useRef<FlatList>(null)
  const isFocused = useIsFocused()

  useEffect(() => {
    store.UserTicketsV2Store.getPastTickets()
  }, [])

  useEffect(() => {
    if ( isFocused) {
      scrollY.value = withTiming(0, { duration: 200 })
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
    store.UserTicketsV2Store.updateTicketHistoryNudge(false)
    store.UserTicketsV2Store.updateTicketHistoryBadge(false)
    store.UserTicketsV2Store.updatePastTicketButton(false)
    navigation.navigate('MyTicketDetails', {
      ticketGroupId: item.ticketGroupId
    })
  }

  const handleSearch = (text: string): void => {
    trackEventCleverTap(TRACK_EVENTS.MY_TICKETS_SEARCH_CLICKED, store.AuthStore)
    store.UserTicketsV2Store.setActiveFilters({ [MY_TICKETS_FILTER_TYPE.SEARCH_TEXT]: text || '' })
  }

  const renderItem = useCallback(({ item, index }: { item: MyTicketsActiveTicketGroup; index: number }) => {
    const isExpireSoon = item?.type === MY_TICKETS_SECTION_TYPE.EXPIRE_SOON
    const isOtherTourney = item?.type === MY_TICKETS_SECTION_TYPE.OTHER_TOURNEY

    return isExpireSoon || isOtherTourney
      ? (
        <CustomLinearGradient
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
        </CustomLinearGradient>
      )
      : (
        <CustomView style={styles.TourneyCardWrapper}>
          <CustomTicketCard key={`${index} - ${item?.title}`} {...item} ticketStatus={TicketListType.ACTIVE} onNavigate={() => onPress(item)} />
        </CustomView>
      )
  }, [])

  const ItemSeparator = (): JSX.Element => <CustomView style={styles.Separator} />

  const ListEmptyComponent = (): JSX.Element => (
    <CustomView style={styles.EmptyView}>
      <CustomImage source={getImage('image_empty_section')} resizeMode="contain" style={styles.TicketImage} />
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

  const translateStyle = useAnimatedStyle(() => {
    const clampedScroll = Math.min(Math.max(scrollY.value || 0, 0), MY_TICKETS_MAX_BAR_HEIGHT - HEADER_HEIGHT)
    return {
      transform: [{ translateY: -clampedScroll }]
    }
  })

  if (loading) {
    return <CustomShimmerPlaceholder count={7} style={styles.ShimmerPlaceholder} containerStyle={styles.ShimmerPlaceholderContainer} />
  }

  return (
    <CustomView style={styles.Container}>
      {activeTickets?.length > 0
        ? (
          <Reanimated.View style={[translateStyle, styles.FilterAndSearch]}>
            <MyTicketsFilter filters={MY_TICKETS_FILTER_TICKET_TYPE} type={MyTicketsOpenFilterType.ACTIVE} openFilters={() => {
              Keyboard.dismiss()
              openFilterModal(MyTicketsOpenFilterType.ACTIVE)
            }} />
            <CustomView style={styles.Search}>
              <FilterSearchInput onSearchFilter={handleSearch} placeholder={'Search Tickets'} />
            </CustomView>

          </Reanimated.View>
        )
        : null}
      <CustomView style={styles.ListContainer}>
        {activeTickets?.length
          ? (
            <ReanimatedFlatList
              ref={listRef}
              data={sortedList}
              onScroll={onScrollListener}
              renderItem={renderItem}
              contentContainerStyle={styles.List}
              showsVerticalScrollIndicator={false}
              ItemSeparatorComponent={ItemSeparator}
              ListEmptyComponent={ListEmptyComponent}
              decelerationRate={0.8}
              scrollEventThrottle={16}
              initialNumToRender={6}
              maxToRenderPerBatch={6}
              updateCellsBatchingPeriod={6}
              windowSize={2}
              keyExtractor={(item, index) => `${item?.title}-${index}`}
            />
          )
          : (
            <EmptyComponent title={translate('myTickets.noActiveTickets')} subTitle={translate('myTickets.noPastTicketsDesc')} showNavigationOptions={true} viewStyle={styles.MarginTop} />
          )}
      </CustomView>
    </CustomView>
  )
})

TabActiveTickets.displayName = 'TabActiveTickets'
