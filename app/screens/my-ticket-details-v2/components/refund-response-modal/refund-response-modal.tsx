import { observer } from 'mobx-react-lite'
import React, { forwardRef, JSX } from 'react'

import {
  SwipeModal,
  CustomView,
  CustomImage,
  CustomButton,
  SwipeModalRef,
  CustomFastText,
  createLazyLoadedModal,
  ILazyLoadedModalChildProps
} from '@components'
import { colors } from '@theme'
import { getImage } from '@assets'
import { styles } from './refund-response-modal.styles'
import { RefundResponseModalRefProps, MyTicketsResponseType } from '@constants'
import { DATE_FORMAT, formatDate } from '@services'
import { translate } from '@translate'

interface ResponseConfig extends ILazyLoadedModalChildProps {
  status: ResponseType | string
  numberOfTickets?: number
  totalAmount?: number | string
}
interface StyleConfig {
  backgroundColor: string
  title: string
  image: string
  text: string
  textColor: string
}

export interface TicketRefundProps extends ResponseConfig {
  hide: () => void
  visible: boolean
  onModalClose: () => void
}

const useStyleConfigMap: Record<MyTicketsResponseType, StyleConfig> = {
  [MyTicketsResponseType.SUCCESS]: {
    backgroundColor: colors.palette.blueF4,
    title: 'Refund Successful',
    image: 'image_ticket_refund_success',
    text: 'Refunded',
    textColor: colors.palette.green0F
  },
  [MyTicketsResponseType.FAILURE]: {
    backgroundColor: colors.palette.redFAF3,
    title: 'Refund Failed',
    image: 'image_ticket_refund_failure',
    text: 'Refund Failed',
    textColor: colors.palette.redAE3
  }
}

const RefundResponseModalComponent = observer(
  forwardRef<SwipeModalRef, TicketRefundProps>((props, ref): JSX.Element => {
    const { status, onModalUnmount, hide, totalAmount, numberOfTickets, onModalClose } = props
    const ticket = numberOfTickets ?? 0

    const onModalHide = (): void => {
      hide()
      onModalUnmount()
      if (status === MyTicketsResponseType.SUCCESS ) {
        onModalClose()
      }
    }

    const currentStyle = useStyleConfigMap[status]

    return (
      <SwipeModal
        tag={'MyTicketsRefundResponseModal'}
        ref={ref}
        isVisible
        onBackdropPress={onModalHide}
        slideDirection={'bottom'}
        onModalHide={onModalHide}
        animationOffset={-500}
        showHeader={false}
        containerStyle={styles.InfoModalContainer}
        enableSwipe={true}
      >
        <CustomView style={styles.Container}>
          <CustomView style={styles.ResponseStatus}>
            <CustomImage source={getImage(currentStyle.image)} resizeMode="contain" style={styles.StatusImage} />
            <CustomView style={styles.TitleSection}>
              <CustomFastText style={styles.RefundTitle}>{currentStyle.title}</CustomFastText>
              {status === MyTicketsResponseType.FAILURE ? <CustomFastText style={styles.SubTitle}>{translate('myTickets.tryAgain')}</CustomFastText> : null}
            </CustomView>
          </CustomView>
          <CustomView style={[styles.RefundDetailsContainer, { backgroundColor: currentStyle.backgroundColor }]}>
            <CustomView style={styles.LeftSection}>
              <CustomFastText
                style={styles.RefundStatus}
              >{`${ticket > 1 ? ticket : ''} ${ticket > 1 ? 'Tickets' : 'Ticket'} ${currentStyle.text}`}</CustomFastText>
              <CustomFastText style={styles.TimeStamp}>{formatDate(new Date(), DATE_FORMAT.MMM_D_YYYY_HH_MM_AMPM)}</CustomFastText>
            </CustomView>
            <CustomFastText style={[styles.TotalAmount, { color: currentStyle.textColor }]}>{status === MyTicketsResponseType.SUCCESS ? '+' : ''}₹{totalAmount ?? 0}</CustomFastText>
          </CustomView>
          <CustomButton title={'Okay'} type="solid" style={styles.CTA} titleStyle={styles.CTATitle} onPress={onModalHide} />
        </CustomView>
      </SwipeModal>
    )
  })
)

export const RefundResponseModal = createLazyLoadedModal<TicketRefundProps, RefundResponseModalRefProps>(RefundResponseModalComponent)
