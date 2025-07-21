import React, { useRef, useState } from 'react'
import { CustomView, ScreenHeader } from '@components'
import { styles } from './my-ticket-details-v2.styles'
import { MyTicketsNavigator, NavigatorVariant } from '../../navigation/my-tickets-navigator'
import { InitialTicketData, RefundModal, RefundResponseModal, UpdateParams } from './components'
import { observer } from 'mobx-react-lite'
import { useStores } from '@models'
import { useNavigation } from '@react-navigation/native'
import { MyTicketDetailsProps, RefundModalRefProps, RefundResponseModalRefProps, TicketDetailsParams, MyTicketsRefundConfig } from '@constants'

export const InitialConfig: MyTicketsRefundConfig = {
  ticketData: InitialTicketData,
  code: '',
  numberOfTickets: 0,
  totalAmount: 0,
  showViewPastBtn: false
}

export const MyTicketDetailsV2: React.FunctionComponent<MyTicketDetailsProps> = observer(({ route }) => {
  const { ticketGroupId } = route?.params || {}
  const refundModalRef = useRef<RefundModalRefProps>(null)
  const responseModalRef = useRef<RefundResponseModalRefProps>(null)
  const [refundModalConfig, setRefundModalConfig] = useState<MyTicketsRefundConfig>(InitialConfig)
  const store = useStores()
  const { UserTicketsV2Store } = store
  const { updateTicketHistoryNudge, updateTicketHistoryBadge, updatePastTicketButton } = UserTicketsV2Store
  const navigation = useNavigation()

  const openRefundModal = (data: TicketDetailsParams): void => {
    const { processingFee, refundAmount, usedTicketCount, totalTicketCount, ticketList, refundedTicketCount, expiredTicketCount, ticketAmount } = data
    const payload = {
      refundAmount,
      ticketAmount,
      processingFee,
      usedTicketCount: (totalTicketCount ?? 0) - ((usedTicketCount ?? 0) + (refundedTicketCount ?? 0) + (expiredTicketCount ?? 0)),
      totalTicketCount,
      isPfApplicable: processingFee > 0,
      ticketList
    }
    setRefundModalConfig({
      ...refundModalConfig,
      ticketData: payload
    })
    refundModalRef.current?.show()
  }

  const showResponseModal = ({ code, numberOfTickets, totalAmount, showViewPastBtn }: UpdateParams): void => {
    setRefundModalConfig({
      ...refundModalConfig,
      code,
      numberOfTickets,
      totalAmount,
      showViewPastBtn
    })
    responseModalRef.current?.show()
  }

  const onModalClose = (): void => {
    if (refundModalConfig?.showViewPastBtn) {
      updatePastTicketButton(true)
    }
    updateTicketHistoryBadge(true)
    updateTicketHistoryNudge(true)
  }

  const onBackPress = (): void => {
    navigation.goBack()
    updateTicketHistoryNudge(false)
    updateTicketHistoryBadge(false)
  }

  return (
    <CustomView style={styles.Container}>
      <ScreenHeader
        titleStyle={styles.HeaderText}
        title={'Ticket Details'}
        onBackButtonPress={onBackPress}
      />
      <MyTicketsNavigator variant={NavigatorVariant.DETAILS} ticketGroupId={ticketGroupId} openRefundModal={openRefundModal} />
      <RefundModal
        ref={refundModalRef}
        ticketData={refundModalConfig.ticketData}
        onUpdate={showResponseModal}
      />
      <RefundResponseModal ref={responseModalRef} status={refundModalConfig.code} numberOfTickets={refundModalConfig.numberOfTickets} totalAmount={refundModalConfig.totalAmount} onModalClose={onModalClose} />
    </CustomView>
  )
})

MyTicketDetailsV2.displayName = 'MyTicketDetailsV2'
