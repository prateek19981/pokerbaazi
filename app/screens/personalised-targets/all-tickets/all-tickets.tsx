import React, { useEffect, useState } from 'react'
import { View, FlatList, RefreshControl } from 'react-native'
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
  const { personalisedTargetTickets = {} } = store.UserTicketsStore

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
    await store.UserTicketsStore.getPersonalisedTargetTickets(screenId, 'past', 'personalized_target')
    setIsRefreshing(false)
  }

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
