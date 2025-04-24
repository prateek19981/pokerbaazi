import React, { useCallback, useState } from 'react'
import { ActivityIndicator, FlatList, View } from 'react-native'
import { useNavigation } from '@react-navigation/native'

import { GenericErrorLottie } from '@components'
import { images } from '@utils'
import { colors } from '@theme'
import { translate } from '@translate'
import { ListItem } from '../list-item/list-item'
import { ListComponentProps } from './list-component.props'
import { styles } from './list.styles'
import ConfirmRefundModal from '../confirm-refund-modal/confirm-refund-modal'
import RefundNowModal from '../refund-now-modal/refund-now-modal'
import RefundSuccessfulModal from '../refund-successful-modal/refund-successful-modal'
import { useStores } from '@models'

const ITEM_HEIGHT = 99

const ListComponent: React.FunctionComponent<ListComponentProps> = (props) => {
  const { ticketsData, fetchData, tabName, totalRecords, filterType } = props
  const [isRefreshing, setRefreshing] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [isRefundModalVisible, setIsRefundModalVisible] = useState(false)
  const [selectedTicket, setSelectedTicket] = useState(null)
  const [isConfirmModalVisible, setIsConfirmModalVisible] = useState(false)
  const [isRefundSuccessModalVisible, setIsRefundSuccessModalVisible] = useState(false)

  const navigation = useNavigation()
  const store = useStores()
  const { postTicketRefund } = store.UserTicketsStore

  const onRefresh = async () => {
    if (isRefreshing || isLoading) return
    try {
      setRefreshing(true)
      await fetchData(tabName, 0, filterType)
    } finally {
      setRefreshing(false)
    }
  }
  const openRefundModal = () => {
    setIsRefundModalVisible(true)
  }

  const closeRefundModal = (): void => {
    setIsRefundModalVisible(false)
    setSelectedTicket(null)
  }
  const openConfirmRefundModal = (ticket) => {
    setIsConfirmModalVisible(true)
    setSelectedTicket(ticket)
    setIsRefundModalVisible(false)
  }

  const closeConfirmRefundModal = (): void => {
    setIsConfirmModalVisible(false)
    setSelectedTicket(null)
  }

  const onRefundSuccess = async (): Promise<void> => {
    const ticketId = selectedTicket?.tickets[0]?.ticketId
    const resp = await postTicketRefund({ ticket_id: ticketId })
    if (resp) {
      onRefresh()
      setIsRefundSuccessModalVisible(true)
    }
    setIsConfirmModalVisible(false)
  }

  const closeRefundSuccessModal = (): void => {
    setIsRefundSuccessModalVisible(false)
    navigation.navigate('PAST TICKETS', {isRefundableTab: true})
  }

  const renderEmptyListComponent = () => (
    <GenericErrorLottie
      title={translate('emptyStateMessages.noTicketsAvailableHeading')}
      detail={translate('emptyStateMessages.noTicketsAvailableText')}
      actionText={translate('emptyStateMessages.noTicketsAvailableActionText')}
      onPress={() => {
        navigation.navigate('CashierOffers')
      }}
      lottieSource={images.image_no_results}
      isLottie={false}
      isImage={true}
    />
  )

  const renderItemListComponent = ({ item }) => (
    <ListItem item={item} tabName={tabName} openRefundModal={openRefundModal} openConfirmRefundModal={openConfirmRefundModal} />
  )

  const renderFooterListComponent = () =>
    isLoading
      ? (
        <View style={styles.FooterLoader}>
          <ActivityIndicator size="large" color={colors.palette.blue04} />
        </View>
      )
      : null

  const onEndReached = async () => {
    if (isRefreshing || isLoading) return
    if (totalRecords > ticketsData.length) {
      setIsLoading(true)
      await fetchData(tabName, 1, filterType)
      setIsLoading(false)
    }
  }

  const getItemLayout = useCallback(
    (data, index) => ({
      length: ITEM_HEIGHT,
      offset: ITEM_HEIGHT * index,
      index
    }),
    [ITEM_HEIGHT]
  )

  return (
    <View style={styles.Container}>
      <FlatList
        contentContainerStyle={styles.List}
        keyExtractor={(item) => (tabName === 'past' && String(item.ticketId)) || (tabName === 'upcoming' && String(item.tournamentKey))}
        data={ticketsData}
        renderItem={renderItemListComponent}
        refreshing={isRefreshing}
        onRefresh={onRefresh}
        onEndReached={onEndReached}
        onEndReachedThreshold={0.7}
        ListEmptyComponent={renderEmptyListComponent}
        ListFooterComponent={renderFooterListComponent}
        getItemLayout={getItemLayout}
        removeClippedSubviews={true}
      />
      {isRefundModalVisible && <RefundNowModal isVisible={isRefundModalVisible} onModalHide={closeRefundModal} />}
      {isRefundSuccessModalVisible && (
        <RefundSuccessfulModal isVisible={isRefundSuccessModalVisible} onModalHide={closeRefundSuccessModal} />
      )}
      <ConfirmRefundModal
        showConfirmModal={isConfirmModalVisible}
        setShowConfirmModal={closeConfirmRefundModal}
        refundableAmount={selectedTicket?.refundableAmount}
        onRefundSuccess={onRefundSuccess}
      />
    </View>
  )
}

export const List: React.FunctionComponent<ListComponentProps> = ListComponent
