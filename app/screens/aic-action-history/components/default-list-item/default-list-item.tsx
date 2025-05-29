import { AICActionHistoryListItem } from '@components'
import { ActionHistoryListType } from '@constants'
import { colors } from '@theme'
import React from 'react'

interface DefaultTransactionListItemProps {
  transaction: any
  openInfoModal: FunctionType
}

const actionHistoryListConfig = {
  [ActionHistoryListType.POWER_UP]: {
    title: 'Power-Ups',
    image: 'image_aic_power_up_icon',
    iconStyle: {
      width: 22,
      height: 22
    },
    iconContainerStyle: {
      backgroundColor: colors.palette.yellowE7
    }
  },
  [ActionHistoryListType.DISCOUNTED_TICKETS]: {
    title: 'Discounted Tournaments',
    image: 'images_tickets_icon',
    iconStyle: {
      width: 22,
      height: 22
    },
    iconContainerStyle: {
      backgroundColor: colors.palette.yellowE7
    }
  },
  [ActionHistoryListType.WITHDRAWAL]: {
    title: '__WITHDRAWALS__ FREE Withdrawals',
    image: 'image_withdraw_icon',
    iconStyle: {
      width: 23,
      height: 23
    },
    iconContainerStyle: {
      backgroundColor: colors.palette.yellowE7
    }
  },
  [ActionHistoryListType.RAKEBACK]: {
    title: '__RAKEBACK__% Cashback',
    image: 'image_rakeback_icon',
    iconStyle: {
      width: 22,
      height: 22
    },
    iconContainerStyle: {
      backgroundColor: colors.palette.yellowE7
    }
  },
  [ActionHistoryListType.MEMBERSHIP]: {
    title: 'AIC Membership',
    image: 'image_aic_logo',
    iconStyle: {
      width: 24,
      height: 28
    }
  }
}

export const DefaultListItem = React.memo((props: DefaultTransactionListItemProps) => {

  const { transaction, openInfoModal } = props

  const { displayText, date, type, activated } = transaction

  const isTransactionTimeLeft = type === ActionHistoryListType.DISCOUNTED_TICKETS || type === ActionHistoryListType.WITHDRAWAL || type === ActionHistoryListType.RAKEBACK
  const isTransactionTimeRight = type === ActionHistoryListType.POWER_UP
  const titleSubText = isTransactionTimeRight ? activated ? 'Activated' : 'Ended' : type === ActionHistoryListType.MEMBERSHIP ? activated ? 'Activated' : 'Deactivated' : ''

  const itemConfig = actionHistoryListConfig[type]

  return (
    <AICActionHistoryListItem
      type={type}
      title={displayText}
      transactionTimeLeft={(isTransactionTimeLeft || !isTransactionTimeRight) ? date : ''}
      transactionTimeRight={isTransactionTimeRight ? date : ''}
      titleSubText={titleSubText}
      titleSubTextColor={activated ? colors.palette.green0F : colors.palette.redA80}
      image={itemConfig?.image}
      iconStyle={itemConfig?.iconStyle}
      iconContainerStyle={itemConfig?.iconContainerStyle}
      openInfoModal={openInfoModal}
    />
  )
})
