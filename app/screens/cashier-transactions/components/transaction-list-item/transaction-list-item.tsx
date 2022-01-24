import React, { useCallback, useRef, useState } from 'react'
import { Text, View } from 'react-native'
import Clipboard from '@react-native-community/clipboard'

import { CardView, CustomButton, CustomTouchableOpacity } from '@components'
import { convertNumberToCommasKLC, DATE_FORMAT, getFormattedDate } from '@utils'
import { DIALOG_STATE, getTransactionStatusConfig, TransactionType } from '@constants'
import { colors, Icon } from '@theme'
import { translate } from '@translate'
import { config } from '@config'
import { useStores } from '@models'

import { TransactionStatusBreakup } from '../transaction-status-breakup/transaction-status-breakup'
import ArrowUp from '../../assets/status-arrow-up.svg'
import ArrowDown from '../../assets/status-arrow-down.svg'

import { styles } from './transaction-list-item.styles'
import RewardsStar from './assets/rewards-star.svg'

export interface TransactionListItemProps {
  transaction: any
  transactionType: TransactionType
  onRevertPress: FunctionType
}

const DepositCode = ({ depositCode }) => {

  const onCopyCodePress = useCallback(() => {
    Clipboard.setString('transaction.depositCode')
  }, [depositCode])

  if (depositCode) {
    return (
      <>
        <View style={styles.ScissorIcon}>
          <Icon size={14} name={'scissor-icon'} color={colors.palette.blue67} />
        </View>
        <CustomTouchableOpacity style={styles.DepositCodeButton} onPress={onCopyCodePress}>
          <Text style={styles.DepositCodeButtonText}>{depositCode}</Text>
        </CustomTouchableOpacity>
      </>
    )
  } else {
    return null
  }
}

const DropDownArrow = ({ isVisible, isStatusDetailVisible, onPress }) => {
  if (isVisible) {
    return (
      <CustomTouchableOpacity style={styles.ViewStatusButton} onPress={onPress}>
        <Text style={styles.ViewStatusText}>View Status</Text>
        {isStatusDetailVisible ? <ArrowUp /> : <ArrowDown />}
      </CustomTouchableOpacity>
    )
  } else {
    return null
  }
}

export const TransactionListItem = (props: TransactionListItemProps) => {
  const store = useStores()

  const {
    transaction,
    transactionType,
    onRevertPress
  } = props

  const [isStatusDetailVisible, setStatusDetailVisible] = useState(false)

  // Initiated
  // Pending
  // Success
  // Approved
  // Credited
  // Debited
  // Failed
  // Rejected
  // Reverted
  // In-Process
  // Semi Approved

  const statusConfig = getTransactionStatusConfig(transactionType, transaction.status)
  const isReward = transactionType === 'REWARDS'

  const onStatusPress = useRef(() => {
    store.ToasterStore.showDialog({
      id: transactionType,
      status: DIALOG_STATE.REQUESTED,
      header: translate('accountApi.fraudWithdrawHeader'),
      message: translate('accountApi.fraudWithdrawMessage').replace('__SUPPORT_MAIL__', config.SUPPORT_CONFIG.EMAIL_ID),
      style: styles.SupportMailText,
    }, { translate: false })
  }).current

  return (
    <CardView key={transaction.transId} style={styles.CardContainer}>
      <View style={styles.TextContainer}>
        <Text numberOfLines={1} style={styles.LeftText}>{transaction.transId}</Text>
        <Text numberOfLines={1} style={styles.RightText}>{getFormattedDate(transaction.date, DATE_FORMAT.MMM_D_YYYY_HH_MM_AMPM)}</Text>
      </View>
      <View style={styles.CardContent}>
        <View style={styles.DataSection}>
          <Text numberOfLines={1} style={styles.LeftTextType}>{transaction.subType}</Text>
          <CustomTouchableOpacity
            disabled={!statusConfig.isStatusTouchable || !transaction.isFraud}
            onPress={onStatusPress}
            style={[styles.LeftTextStatusContainer, { backgroundColor: statusConfig.backgroundColor }]}
          >
            <Text numberOfLines={1} style={styles.LeftTextStatus}>{statusConfig.statusLabel || transaction.status}</Text>
          </CustomTouchableOpacity>
        </View>

        <View style={styles.DepositCodeContainer}>
          <DepositCode depositCode={transaction.depositCode}/>
          <DropDownArrow
            isVisible={transaction.isFraud && statusConfig.showDropDown}
            isStatusDetailVisible={isStatusDetailVisible}
            onPress={() => setStatusDetailVisible(!isStatusDetailVisible)}
          />
          {
            (statusConfig.showRevert && !transaction.isFraud) &&
            <CustomButton
              onPress={() => onRevertPress(transaction.transId)}
              label={'Revert'}
            />
          }
        </View>

        <View style={styles.AmountContainer}>
          {isReward ? <RewardsStar width={14} height={14} /> : null}
          <Text style={isReward ? styles.RewardBalanceText : styles.BalanceText}>
            {'\u20B9'}{convertNumberToCommasKLC(transaction.amount, false, true)}
          </Text>
        </View>
      </View>
      {
        isStatusDetailVisible
          ? <TransactionStatusBreakup transId={transaction?.transId} data={statusConfig} />
          : null
      }
    </CardView>
  )
}
