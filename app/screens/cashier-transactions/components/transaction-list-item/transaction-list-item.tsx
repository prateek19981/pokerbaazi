import React, { useEffect, useRef, useState } from 'react'
import { Animated, Easing, Text, View } from 'react-native'

import { CardView, CustomButton, CustomTouchableOpacity } from '@components'
import { addCommasToNumber, addKLCToNumber, convertNumberToCommasKLC, DATE_FORMAT, getFormattedDate } from '@utils'
import { DIALOG_STATE, getTransactionStatusConfig, TransactionType } from '@constants'
import { fonts, Icon, useTheme } from '@theme'
import { translate } from '@translate'
import { config } from '@config'
import { useStores } from '@models'

import { TransactionStatusBreakup } from '../transaction-status-breakup/transaction-status-breakup'
import ArrowUp from '../../assets/status-arrow-up.svg'
import ArrowDown from '../../assets/status-arrow-down.svg'
import RewardsStar from './assets/rewards-star.svg'

import { makeStyles } from './transaction-list-item.styles'

export interface TransactionListItemProps {
  transaction: any
  transactionType: TransactionType
  onRevertPress: FunctionType
}

const DepositCode = ({ depositCode }) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  if (depositCode) {
    return (
      <View>
        <View style={styles.ScissorIcon}>
          <Icon size={14} name={'scissor-icon'} color={isDark ? colors.palette.whiteEA : colors.palette.blue67} />
        </View>
        <View style={styles.DepositCodeButton}>
          <Text style={styles.DepositCodeButtonText}>{depositCode}</Text>
        </View>
      </View>
    )
  } else {
    return null
  }
}

const DropDownArrow = ({ label, isVisible, isStatusDetailVisible, onPress }) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  if (isVisible) {
    return (
      <CustomTouchableOpacity style={styles.ViewStatusButton} onPress={onPress}>
        <Text style={styles.ViewStatusText}>{label}</Text>
        {isStatusDetailVisible ? <ArrowUp fill={isDark ? colors.palette.whiteEA : colors.palette.blue04} /> : <ArrowDown fill={isDark ? colors.palette.whiteEA : colors.palette.blue04} />}
      </CustomTouchableOpacity>
    )
  } else {
    return null
  }
}

export const TransactionListItem = (props: TransactionListItemProps) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const store = useStores()
  const [isFooterActive, setIsFooterActive] = useState(false);

  const {
    transaction,
    transactionType,
    onRevertPress
  } = props

  const [isStatusDetailVisible, setStatusDetailVisible] = useState(false)

  const statusConfig = getTransactionStatusConfig(transactionType, transaction.status, transaction.transType)
  const isReward = transactionType === 'REWARDS'
  const animatedValue = useRef(new Animated.Value(0)).current


  const onStatusPress = useRef(() => {
    store.ToasterStore.showDialog({
      id: transactionType,
      status: DIALOG_STATE.REQUESTED,
      header: translate('accountApi.fraudWithdrawHeader'),
      message: translate('accountApi.fraudWithdrawMessage').replace('__SUPPORT_MAIL__', config.SUPPORT_CONFIG.EMAIL_ID),
      style: styles.SupportMailText,
    }, { translate: false })
  }).current

  const handleViewDetailsOnPress = () => {
    setStatusDetailVisible(!isStatusDetailVisible)
    const {feeDeducted, tdsDeducted, creditedAmount} = transaction
    if(feeDeducted || tdsDeducted || creditedAmount) {
      setIsFooterActive(!isFooterActive)
    }
  }

  useEffect(() => {
    Animated.timing(animatedValue, {
      toValue: isFooterActive ? 64 : 0,
      duration: 200,
      easing: Easing.out(Easing.ease),
      useNativeDriver: false
    }).start()
  }, [isFooterActive])

  const TransactionItemFooter = () => (
    <View style={styles.FooterContainer}>
      <View style={styles.ColumnContainer}>
        <Text style={styles.DeductionTitle}>
          Fee Deducted
        </Text>
        <Text style={styles.DeductionValue}>
          ₹{addCommasToNumber(transaction.feeDeducted) || 0}
        </Text>
      </View>
      <View style={styles.ColumnContainer}>
        <Text style={styles.DeductionTitle}>
          TDS Deducted
        </Text>
        <Text style={styles.DeductionValue}>
          ₹{addCommasToNumber(transaction.tdsDeducted) || 0}
        </Text>
      </View>
      <View style={styles.AmountCreditContainer}>
        <View>
          <Text style={styles.DeductionTitle}>
            Amount Credited
          </Text>
          <Text style={styles.DeductionValue}>
            ₹{addCommasToNumber(transaction.creditedAmount) || 0}
          </Text>
        </View>
      </View>
    </View>
  )
  

  return (
    <CardView key={transaction.transId} style={styles.CardContainer}>
      <View style={styles.ContentContainer}>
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
              label={statusConfig.dropDownLabel}
              isVisible={((transaction.tournament || transaction.isFraud) && statusConfig.showDropDown) || (transactionType === 'WITHDRAWALS' && transaction.status !== 'Failed' && (transaction.feeDeducted || transaction.tdsDeducted || transaction.creditedAmount))}
              isStatusDetailVisible={isStatusDetailVisible}
              onPress={handleViewDetailsOnPress}
            />
            {
              (statusConfig.showRevert && !transaction.isFraud) &&
              <CustomButton
                onPress={() => onRevertPress(transaction.transId)}
                title={'Revert'}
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
          isStatusDetailVisible && (transaction.tournament || transaction.isFraud) && statusConfig.showDropDown
            ? <TransactionStatusBreakup data={statusConfig} transaction={transaction} />
            : null
        }
      </View>
      <Animated.View style={{height: animatedValue, opacity: animatedValue}}>
        <TransactionItemFooter />
      </Animated.View> 
    </CardView>
  )
}
