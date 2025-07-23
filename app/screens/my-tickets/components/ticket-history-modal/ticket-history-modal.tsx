import { createLazyLoadedModal, CustomButton, CustomFastText, CustomView, ILazyLoadedModalChildProps, SwipeModal, SwipeModalRef } from '@components'
import { TicketHistoryCard } from '../../../../screens/my-ticket-details-v2/components'
import { MY_TICKETS_SOURCE_LABEL, MyTicketsGroupTicketType, MyTicketsHistoryProp, TICKET_TYPE } from '@constants'
import React, { forwardRef, JSX, useCallback, useRef } from 'react'
import { styles } from './ticket-history-modal.styles'
import { FlatList } from 'react-native'
import { translate } from '@translate'

interface TicketHistoryPayload {
  ticketHistory: MyTicketsHistoryProp[]
  data: MyTicketsGroupTicketType
}

interface TicketHistoryModel extends ILazyLoadedModalChildProps {
  data: TicketHistoryPayload
  onModalClose: () => void
}

export interface TicketHistoryProps extends TicketHistoryModel {
  hide: () => void
  visible: boolean
}

export interface TicketHistoryModalRef {
  show: () => void
  hide: () => void
}

const ModalComponent = forwardRef<SwipeModalRef, TicketHistoryProps>((props, ref): JSX.Element => {

  const { data, hide, onModalUnmount, onModalClose } = props
  const { ticketHistory = [], data: ticketData } = data || {}

  const onModalHide = useRef(() => {
    hide && hide()
    onModalClose()
  }).current

  const renderHistoryCard = useCallback(({ item, index }: { item: MyTicketsHistoryProp; index: number }) => (
    <TicketHistoryCard item={item} index={index} />
  ), [])

  const ItemSeparator = (): JSX.Element => (
    <CustomView style={styles.Separator} />
  )

  return (
    <SwipeModal
      tag={'TicketHistoryModal'}
      ref={ref}
      isVisible
      onBackdropPress={onModalHide}
      slideDirection={'bottom'}
      onModalHide={onModalUnmount}
      animationOffset={-500}
      showHeader={false}
      enableSwipe={false}
      containerStyle={styles.InfoModalContainer}
    >
      <CustomView style={styles.Container}>
        <CustomView style={styles.ModalHeaderContainer}>
          <CustomFastText style={styles.ModalHeaderTitle}>{translate('myTickets.ticketHistory')}</CustomFastText>
          <CustomFastText style={styles.SourceText}>Source: {ticketData?.ticketType === TICKET_TYPE.TICKET_TYPE_PSL ? 'PSL' : MY_TICKETS_SOURCE_LABEL[ticketData?.source]}</CustomFastText>
        </CustomView>
        <CustomView style={styles.ListContainer}>
          <FlatList
            data={ticketHistory}
            renderItem={renderHistoryCard}
            contentContainerStyle={styles.List}
            ItemSeparatorComponent={ItemSeparator}
            showsVerticalScrollIndicator={false}

          />
        </CustomView>
        <CustomButton
          title={'Close'}
          type="solid"
          style={styles.BottomBtn}
          titleStyle={styles.ConfirmButtonTextStyle}
          onPress={onModalHide}
        />
      </CustomView>
    </SwipeModal>
  )
})

export const TicketHistoryModal = createLazyLoadedModal<TicketHistoryProps, TicketHistoryModalRef>(ModalComponent)