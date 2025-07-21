import React, { forwardRef, JSX, useState, useEffect } from 'react'
import {
  createLazyLoadedModal,
  CustomButton,
  CustomFastText,
  CustomImage,
  CustomPressable,
  CustomView,
  Icon,
  ModalAnimation,
  SwipeModal,
  SwipeModalRef
} from '@components'
import { colors } from '@theme'
import { getImage } from '@assets'
import { useStores } from '@models'
import { styles } from './refund-modal.styles'
import { HorizontalLine } from '../ticket-details/components'
import { MyTicketsRefundModalParams, RefundModalRefProps, MyTicketsResponseType } from '@constants'
import { IRefundModal, RefundDataConfig, TicketCounterProps, TicketOperation } from './refund-modal.props'
import { translate } from '@translate'
import { TRACK_EVENTS, trackEventCleverTap } from '@utils'

export const InitialTicketData: MyTicketsRefundModalParams = {
  refundAmount: 0,
  processingFee: 0,
  usedTicketCount: 0,
  totalTicketCount: 0,
  ticketAmount: 0,
  isPfApplicable: false,
  ticketList: []
}

const InitialRefundData = {
  noOfTickets: 0,
  refundAmount: '-',
  processingFee: '-',
  totalTicketAmount: '-'
}

const TicketCounter: React.FunctionComponent<TicketCounterProps> = (props) => {
  const { onIncrement, onDecrement, currentTickets, totalTickets } = props

  return (
    <CustomView style={styles.TicketCounterContainer}>
      <CustomPressable
        onPress={onDecrement}
        disabled={currentTickets === 1 && totalTickets > 1}
        style={[styles.TicketBtn, currentTickets === 1 && totalTickets > 1 && styles.DisabledTicketBtn]}
      >
        <Icon name={'subtraction'} size={12} color={currentTickets === 1 && totalTickets > 1 ? colors.palette.greyB8B : colors.palette.blue04} />
      </CustomPressable>
      <CustomFastText style={styles.TicketCounts}>
        {currentTickets}/{totalTickets}
      </CustomFastText>
      <CustomPressable
        onPress={onIncrement}
        disabled={currentTickets === totalTickets}
        style={[styles.TicketBtn, currentTickets === totalTickets && styles.DisabledTicketBtn]}
      >
        <Icon name={'addition-rounded'} size={12} color={currentTickets === totalTickets ? colors.palette.greyB8B : colors.palette.blue04} />
      </CustomPressable>
    </CustomView>
  )
}

const RefundModalComponent = forwardRef<SwipeModalRef, IRefundModal>((props, ref): JSX.Element => {
  const [refundData, setRefundData] = useState<RefundDataConfig>(InitialRefundData)
  const [isLoading, setLoading] = useState<boolean>(false)
  const store = useStores()
  const { hide, ticketData, onModalUnmount, onUpdate } = props
  const { totalTicketCount, usedTicketCount, isPfApplicable, ticketList } = ticketData

  useEffect(() => {
    const ticketRefund = Number(ticketData.refundAmount ?? 0)
    const ticketFee = Number(ticketData.processingFee ?? 0)
    const totalAmount = Number(ticketData.ticketAmount ?? 0)

    setRefundData({
      noOfTickets: 1,
      refundAmount: ticketRefund.toString(),
      processingFee: isPfApplicable ? ticketFee.toString() : '0',
      totalTicketAmount: totalAmount.toString()
    })

  }, [])

  const ticketCount = usedTicketCount ?? 0
  const isConfirmBtnDisabled = totalTicketCount > 1 && refundData.noOfTickets === 0

  const calculateRefundData = (currentData: RefundDataConfig, ticketDelta: number): RefundDataConfig => {
    const { refundAmount: ticketRefund = 0, processingFee: ticketFee = 0, ticketAmount } = ticketData
    const newNoOfTickets = currentData.noOfTickets + ticketDelta

    if (newNoOfTickets === 0) {
      return {
        ...currentData,
        noOfTickets: 0,
        refundAmount: '-',
        processingFee: '-',
        totalTicketAmount: '-'
      }
    }
    const totalTicketAmount = (Number(currentData.totalTicketAmount) || 0) + ticketAmount * ticketDelta
    const refundAmount = (Number(currentData.refundAmount) || 0) + ticketRefund * ticketDelta
    const processingFee = (Number(currentData.processingFee) || 0) + ticketFee * ticketDelta

    return {
      ...currentData,
      noOfTickets: newNoOfTickets,
      refundAmount: refundAmount.toString(),
      processingFee: processingFee.toString(),
      totalTicketAmount: totalTicketAmount.toString()
    }
  }

  const updateTicketCounter = (type: TicketOperation): void => {
    setRefundData((prevData) => calculateRefundData(prevData, type))
  }

  const onCancelPress = () => {
    trackEventCleverTap(TRACK_EVENTS.MY_TICKETS_REFUND_ACTION_CLICKED, store.AuthStore, {
      button: 'cancel',
      number: refundData.noOfTickets
    })
    hide?.()
  }

  const onRefundPress = async (): Promise<void> => {
    setLoading(true)
    trackEventCleverTap(TRACK_EVENTS.MY_TICKETS_REFUND_ACTION_CLICKED, store.AuthStore, {
      button: 'confirm',
      number: refundData.noOfTickets
    })
    const payload = {
      ticketIds: ticketList.slice(0, refundData.noOfTickets).map(ticket => String(ticket.id)),
      ticketList: ticketList,
      ticketRefundCount: refundData.noOfTickets
    }
    const res = await store.UserTicketsV2Store.updateTicketRefundStatus(payload)
    const { totalTicketCount: totalCount, usedTicketCount: usedCount, refundedTicketCount: refundedCount, expiredTicketCount: expiredCount } = res.ticketData
    const showBtn = totalCount === (usedCount + refundedCount + expiredCount)
    hide()
    onUpdate({
      code: res.status as MyTicketsResponseType,
      numberOfTickets: refundData.noOfTickets,
      totalAmount: refundData.refundAmount,
      showViewPastBtn: showBtn
    })
    setTimeout(() => {
      setLoading(false)
    }, 2000)
  }

  return (
    <SwipeModal
      tag={'MyTicketsRefundModal'}
      ref={ref}
      isVisible
      onBackdropPress={hide}
      slideDirection={'bottom'}
      onModalHide={onModalUnmount}
      animationOffset={-500}
      showHeader={false}
      springConfig={{ mass: 0.4 }}
      inOutAnimation={ModalAnimation.SPRING}
      containerStyle={styles.InfoModalContainer}
      enableSwipe={true}
    >
      <CustomView style={styles.Container}>
        <CustomView style={styles.ModalHeader}>
          <CustomImage source={getImage('image_ticket_details_refund_icon')} resizeMode="contain" style={styles.CoinImage} />
          <CustomFastText style={styles.ModalHeaderText}>{ticketCount > 1 ? translate('myTickets.refundTickets') : translate('myTickets.refundTicket') }</CustomFastText>
        </CustomView>
        <CustomView style={styles.RefundSection}>
          {totalTicketCount > 1
            ? (
              <>
                <CustomView style={styles.InnerSections}>
                  <CustomFastText style={styles.AddTicketsText}>Add Tickets To Refund</CustomFastText>
                  <TicketCounter
                    onIncrement={() => updateTicketCounter(TicketOperation.INCREMENT)}
                    onDecrement={() => updateTicketCounter(TicketOperation.DECREMENT)}
                    currentTickets={refundData.noOfTickets}
                    totalTickets={ticketCount}
                  />
                </CustomView>
                <CustomView style={styles.HorizontalLine}>
                  <HorizontalLine width={'100%'} height={1} />
                </CustomView>
              </>
            )
            : null}

          <CustomView style={styles.InnerSections}>
            <CustomFastText style={styles.SectionTexts}>Ticket Amount</CustomFastText>
            <CustomFastText style={styles.SectionTexts}>
              {Number(refundData?.totalTicketAmount) > 0 ? `₹${refundData?.totalTicketAmount}` : refundData?.totalTicketAmount}
            </CustomFastText>
          </CustomView>
          {isPfApplicable
            ? (
              <CustomView style={styles.InnerSections}>
                <CustomFastText style={styles.SectionTexts}>Processing Fee</CustomFastText>
                <CustomFastText style={styles.SectionTexts}>
                  {' '}
                  {Number(refundData?.processingFee) > 0 ? `-₹${refundData?.processingFee}` : refundData?.processingFee}
                </CustomFastText>
              </CustomView>
            )
            : null}
          <CustomView style={styles.VerticalLine} />
          <CustomView style={styles.InnerSections}>
            <CustomFastText style={styles.TotalAmountText}>Total Refund Amount</CustomFastText>
            <CustomFastText style={[styles.TotalAmountText, styles.Amount]}>
              {Number(refundData?.refundAmount) > 0 ? `₹${refundData?.refundAmount}` : refundData?.refundAmount}
            </CustomFastText>
          </CustomView>
        </CustomView>
        <CustomView style={styles.InfoSection}>
          <Icon name={'info-icon-cashier'} size={15} color={colors.palette.gre7A7} />
          <CustomFastText style={styles.InfoText}>
            {translate('myTickets.refundDescription')}
          </CustomFastText>
        </CustomView>
        <CustomView style={styles.RefundBottomSection}>
          <CustomButton title={'Cancel'} type="outline" style={styles.BottomBtn} titleStyle={styles.CancelButtonTextStyle} onPress={onCancelPress} />
          <CustomButton
            title={'Confirm'}
            type="solid"
            style={[styles.BottomBtn, isConfirmBtnDisabled && styles.DisabledTicketBtn]}
            titleStyle={[styles.ConfirmButtonTextStyle, isConfirmBtnDisabled && styles.DisableButtonTestStyle]}
            onPress={onRefundPress}
            disabled={isConfirmBtnDisabled}
            isLoading={isLoading}
          />
        </CustomView>
      </CustomView>
    </SwipeModal>
  )
})

export const RefundModal = createLazyLoadedModal<IRefundModal, RefundModalRefProps>(RefundModalComponent)
