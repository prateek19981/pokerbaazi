import React from 'react'

import { colors } from '@theme'
import { DATE_FORMAT, formatDate } from '@services'
import { styles } from './ticket-history-card.styles'
import { CustomView, CustomFastText } from '@components'
import { MY_TICKETS_TICKET_STATUS, MyTicketsHistoryProp } from '@constants'

interface TicketHistoryCardProps {
  item: MyTicketsHistoryProp
  index: number
}

const statusStyleMap: Record<MY_TICKETS_TICKET_STATUS, { backgroundColor: string; color: string; text: string }> = {
  [MY_TICKETS_TICKET_STATUS.REFUNDED]: {
    backgroundColor: colors.palette.blueF4,
    color: colors.palette.blue67,
    text: 'Refunded'
  },
  [MY_TICKETS_TICKET_STATUS.USED]: {
    backgroundColor: colors.palette.greenF1F,
    color: colors.palette.green376,
    text: 'Used'
  },
  [MY_TICKETS_TICKET_STATUS.REGISTERED]: {
    backgroundColor: colors.palette.greenF1F,
    color: colors.palette.green376,
    text: 'Used'
  },
  [MY_TICKETS_TICKET_STATUS.EXPIRED]: {
    backgroundColor: colors.palette.redFAF3,
    color: colors.palette.redAE3,
    text: 'Expired'
  }
}

const dateFormat = DATE_FORMAT.D_MMMM_YYYY_at_HH_mm

export const TicketHistoryCard: React.FunctionComponent<TicketHistoryCardProps> = (props) => {
  const { item, index } = props
  const styleConfig = statusStyleMap[item.status]

  return (
    <CustomView style={styles.HistoryCard} key={index}>
      <CustomView style={styles.TopContainer}>
        {
          (item?.ticketCount ?? 0) > 1
            ? (
              <CustomView style={styles.TicketCountPill}>
                <CustomFastText style={styles.TicketCountText}>{item?.ticketCount ?? 0} Tickets</CustomFastText>
              </CustomView>
            )
            : null
        }
        <CustomView style={[styles.TicketStatus, { backgroundColor: styleConfig.backgroundColor }]}>
          <CustomFastText style={[styles.TicketStatusText, { color: styleConfig.color }]}>{item?.status === MY_TICKETS_TICKET_STATUS.REGISTERED ? 'Used' : styleConfig.text}</CustomFastText>
        </CustomView>
      </CustomView>
      <CustomView style={styles.TicketNameContainer}>
        <CustomFastText style={styles.TicketName}>{item?.title}</CustomFastText>
        {
          item?.status === MY_TICKETS_TICKET_STATUS.REFUNDED
            ? (
              <CustomFastText style={styles.AmountText}>{(item?.totalRefundAmount > 0) ? `+₹${item.totalRefundAmount}` : ''}</CustomFastText>
            )
            : null
        }

      </CustomView>
      <CustomFastText style={styles.DateTime}>{formatDate(item?.timeStamp, dateFormat)}</CustomFastText>
    </CustomView>
  )
}
