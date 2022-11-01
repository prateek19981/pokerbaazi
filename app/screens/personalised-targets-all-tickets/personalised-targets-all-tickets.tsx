import React, { useEffect, useRef, useState } from 'react'
import { View, FlatList, RefreshControl, ActivityIndicator } from 'react-native'

import { useTheme } from '@theme'
import { ScreenHeader, LoadProgress, GenericErrorLottie, CustomFlashList } from '@components'
import { DATE_FORMAT, formatDate, images } from '@utils'
import { INITIAL_PAGE_NUM, RECORD_LIMIT } from '@constants'
import { useStores } from '@models'
import { translate } from '@translate'

import { PersonalisedTargetTicketStub } from './components/personalised-targets-all-tickets-ticket-stub'

import { makeStyles } from './personalised-targets-all-tickets.styles'

const screenId = 'PersonalisedTargetsAllTickets'

export const PersonalisedTargetsAllTickets = () => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const store = useStores()
  const { personalisedTargetTickets = {}, totalRecords = 0 } = store.UserTicketsStore

  const [pageNum, setPageNum] = useState(INITIAL_PAGE_NUM)
  const [isLoadingFromBottom, setLoadingFromBottom] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [isRefreshing, setIsRefreshing] = useState(false)

  const onRefresh = async () => {
    setIsRefreshing(true)
    await store.UserTicketsStore.getPersonalisedTargetTickets(screenId, 'past', 'personalized_target', INITIAL_PAGE_NUM)
    setIsRefreshing(false)
  }

  const onEndReached = async () => {
    if (isLoadingFromBottom || totalRecords < RECORD_LIMIT * (pageNum + 1)) return
    setLoadingFromBottom(true)
    await store.UserTicketsStore.getPersonalisedTargetTickets(screenId, 'past', 'personalized_target', pageNum + 1)
    setPageNum(pageNum + 1)
    setLoadingFromBottom(false)
  }

  useEffect(() => {
    (async () => {
      setIsLoading(true)
      await store.UserTicketsStore.getPersonalisedTargetTickets(screenId, 'past', 'personalized_target', INITIAL_PAGE_NUM)
      setIsLoading(false)
    })()
  }, [])

  const ListFooterComponent = () =>
    isLoadingFromBottom ? (
      <ActivityIndicator
        style={styles.ActivityIndicator}
        hidesWhenStopped={true}
        color={colors.palette.white}
        size="large"
      />
    ) : null

  const renderItem = ({ item }) => {
    const ticketDate = formatDate(item.startDate, DATE_FORMAT.DD_MMMM_YYYY_h_mm_A)
    return (
      <PersonalisedTargetTicketStub ticketHeader={item.name} ticketDate={ticketDate.split(',')[0]} ticketTime={ticketDate.split(',')[1]} />
    )
  }

  const listKeyExtractor = useRef((item, index) => `RenderItem${index}`).current

  return (
    <View style={styles.Container}>
      <ScreenHeader title={'All Tickets'} containerStyle={styles.HeaderStyle} titleColor={colors.headerTitleColor} isModal={false} />
      {isLoading
        ? <LoadProgress visible={true} />
        : (
          <View style={styles.FlatListContainer}>
            {
              personalisedTargetTickets?.length
                ? <CustomFlashList
                  data={personalisedTargetTickets}
                  renderItem={renderItem}
                  keyExtractor={listKeyExtractor}
                  isRefreshing={isRefreshing}
                  refreshControl={<RefreshControl refreshing={isRefreshing} onRefresh={onRefresh} tintColor={colors.palette.white} />}
                  onEndReached={onEndReached}
                  onEndReachedThreshold={0.5}
                  ListFooterComponent={ListFooterComponent}
                />
                : <GenericErrorLottie
                  detail={translate(`emptyStateMessages.noTicketsFound`)}
                  lottieSource={images['image_no_results']}
                  isLottie={false}
                  isImage={true}
                />
            }
          </View>)}
    </View>
  )
}
