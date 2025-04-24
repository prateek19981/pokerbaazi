import React, { useState } from 'react'
import { FlatList, View } from 'react-native'
import { CustomButton, CustomText } from '@components'
import { useTheme } from '@theme'
import { ListItem } from '../list-item/list-item'
import { useStores } from '@models'
import { ListComponentProps } from './list-component.props'
import { makeStyles } from './list.styles'
import ConfirmRefundModal from '../../../drawer-my-tickets/components/confirm-refund-modal/confirm-refund-modal'
import RefundSuccessfulModal from '../../../drawer-my-tickets/components/refund-successful-modal/refund-successful-modal'
import { useNavigation } from '@react-navigation/native'

const ListComponent: React.FunctionComponent<ListComponentProps> = (props) => {
  const { ticketsData, tournamentDate, buyIn, refundableAmount, isRefundable } = props
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const [isConfirmModalVisible, setIsConfirmModalVisible] = useState(false)
  const [isRefundSuccessModalVisible, setIsRefundSuccessModalVisible] = useState(false)
  const store = useStores()
  const navigation = useNavigation()
  const { postTicketRefund } = store.UserTicketsStore
  const openConfirmRefundModal = () => {
    setIsConfirmModalVisible(true)
  }
  const closeConfirmRefundModal = (): void => {
    setIsConfirmModalVisible(false)

  }

  const onRefundSuccess = async (): Promise<void> => {
    const ticketId = ticketsData?.[0]?.ticketId
    const resp = await postTicketRefund({ ticket_id: ticketId })
    await store.UserTicketsStore.getUserTickets('', 'upcoming', 0)
    if (resp) {
      setIsRefundSuccessModalVisible(true)
    }
    setIsConfirmModalVisible(false)
  }

  const closeRefundSuccessModal = (): void => {
    setIsRefundSuccessModalVisible(false)
    navigation.navigate('PAST TICKETS', {isRefundableTab: true})

  }
  const renderItemListComponent = ({ item }) => <ListItem item={item} tournamentDate={tournamentDate} buyIn={buyIn}/>

  const renderEmptyListComponent = () => (
    <View style={styles.EmptyListComponent}>
      <CustomText>No tables match your filter criteria.</CustomText>
    </View>
  )

  const renderHeaderListComponent = () => (
    <View style={styles.HeaderContainer}>
      <CustomText style={styles.HeaderListComponent}>
        {ticketsData.length > 1 ? `${ticketsData.length} Tickets` : `${ticketsData.length} Ticket`} for this Tournament
      </CustomText>
      {isRefundable && <CustomButton
        title="Refund"
        type="solid"
        style={[styles.ButtonStyle, styles.ResetStyle]}
        titleStyle={styles.ResetTextStyle}
        loaderColor={colors.palette.white}
        onPress={openConfirmRefundModal}
      /> }
    </View>
  )

  return (
    <View style={styles.Container}>
      <FlatList
        keyExtractor={(item) => String(item.ticketId)}
        data={ticketsData}
        renderItem={renderItemListComponent}
        ListEmptyComponent={renderEmptyListComponent}
        ListHeaderComponent={ticketsData.length ? renderHeaderListComponent : null}
      />
      {isRefundSuccessModalVisible && (
        <RefundSuccessfulModal isVisible={isRefundSuccessModalVisible} onModalHide={closeRefundSuccessModal} />
      )}
      {isConfirmModalVisible && (<ConfirmRefundModal
        showConfirmModal={isConfirmModalVisible}
        setShowConfirmModal={closeConfirmRefundModal}
        refundableAmount={refundableAmount}
        onRefundSuccess={onRefundSuccess}
      />)}
    </View>
  )
}

export const List: React.FunctionComponent<ListComponentProps> = ListComponent
