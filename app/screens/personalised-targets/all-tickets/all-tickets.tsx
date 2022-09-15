import React, { useEffect, useState } from 'react'
import { View, FlatList, RefreshControl, ActivityIndicator } from 'react-native'
import { useTheme } from '@theme'
import { makeStyles } from './all-tickets.styles'
import { ScreenHeader, LoadProgress, GenericErrorLottie } from '@components'
import { TicketStub } from './components/ticket-stub'
import { DATE_FORMAT, formatDate } from '@baazi-games/js-common-utils'

import { useStores } from '@models'
import { translate } from '@translate'
import { images } from '@utils'

type AllTicketsProps = {}

export const AllTickets: React.FunctionComponent<AllTicketsProps> = props => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const store = useStores()
  const { personalisedTargetTickets = {}, totalRecords = 0, getPersonalisedTargetTickets } = store.UserTicketsStore
  const [pageNum, setPageNum] = useState(INITIAL_PAGE_NUM)
  const [isLoadingFromBottom, setisLoadingFromBottom] = useState(false)

  const screenId = 'AllTickets'
  const { tickets = {} } = personalisedTargetTickets

  const [isLoading, setIsLoading] = useState(true)
  const [isRefreshing, setIsRefreshing] = useState(false)

  useEffect(() => {
    (async () => {
      setIsLoading(true)
      await store.UserTicketsStore.getPersonalisedTargetTickets(screenId, 'past', 'personalized_target')
      setIsLoading(false)
    })()
  }, [])

  const onRefresh = async () => {
    setIsRefreshing(true)
    await store.UserTicketsStore.getPersonalisedTargetTickets(screenId, 'past', 'personalized_target', 0)
    setIsRefreshing(false)
  }

  const onEndReached = async () => {
    if (isLoadingFromBottom || totalRecords < RECORD_LIMIT * (pageNum + 1)) return
    setisLoadingFromBottom(true)
    await getPersonalisedTargetTickets(screenId, 'past', 'personalized_target', pageNum + 1)
    setPageNum(pageNum + 1)
    setisLoadingFromBottom(false)
  }

  const listFooterComponent = () =>
    isLoadingFromBottom ? (
      <ActivityIndicator
        style={styles.ActivityIndicator}
        hidesWhenStopped={true}
        color={colors.palette.white}
        size="large"
      />
    ) : null

  const Item = ({ name, ticketDate }) => (
    <TicketStub ticketHeader={name} ticketDate={ticketDate.split(',')[0]} ticketTime={ticketDate.split(',')[1]} />
  )

  const renderItem = ({ item }) => (
      <Item name={item.name}
        ticketDate={formatDate(item.startDate, DATE_FORMAT.DD_MMMM_YYYY_h_mm_A)}/>
  )
  return (
          <View style={styles.Container}>
            <ScreenHeader title={'All Tickets'}
              containerStyle={styles.HeaderStyle}
              titleColor={colors.headerTitleColor}
              isModal={false}
            />
            {isLoading
              ? <LoadProgress visible={true}/>
              : (
            <View style={styles.FlatListContainer}>
              {
                tickets?.length ?
                  <FlatList
                  data={tickets}
                  renderItem={renderItem}
                  keyExtractor={(item, index) => `RenderItem${index}`}
                  showsVerticalScrollIndicator={false}
                  showsHorizontalScrollIndicator={false}
                  refreshing={isRefreshing}
                  refreshControl={
                    <RefreshControl refreshing={isRefreshing} onRefresh={onRefresh} tintColor={colors.palette.white} />
                  }
                  onEndReached={onEndReached}
                  onEndReachedThreshold={0.5}
                  ListFooterComponent={listFooterComponent}
                />
                :
                <GenericErrorLottie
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
