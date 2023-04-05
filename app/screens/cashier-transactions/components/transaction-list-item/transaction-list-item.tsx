import React, { useEffect, useRef, useState } from 'react'
import { Animated, Easing, View } from 'react-native'

import { CardView, CustomButton, CustomText, CustomTouchableOpacity, Icon } from '@components'
import { addCommasToNumber, convertNumberToCommasKLC, DATE_FORMAT, getFormattedDate } from '@utils'
import { DIALOG_STATE, getTransactionStatusConfig, TransactionType } from '@constants'
import { useTheme } from '@theme'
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
          <CustomText style={styles.DepositCodeButtonText}>{depositCode}</CustomText>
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
        <CustomText style={styles.ViewStatusText}>{label}</CustomText>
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

  const { transaction, transactionType, onRevertPress } = props

  const [isStatusDetailVisible, setStatusDetailVisible] = useState(false)

  const statusConfig = getTransactionStatusConfig(transactionType, transaction.status, transaction.transType)
  const animatedValue = useRef(new Animated.Value(0)).current

  const isReward = transactionType === 'REWARDS'
  const showBreakup = statusConfig.showBreakup && (transaction.feeDeducted || transaction.tdsDeducted || transaction.creditedAmount)

  const onStatusPress = useRef(() => {
    store.ToasterStore.showDialog({
      id: transactionType,
      status: DIALOG_STATE.REQUESTED,
      header: translate('accountApi.fraudWithdrawHeader'),
      message: translate('accountApi.fraudWithdrawMessage').replace('__SUPPORT_MAIL__', config.SUPPORT_CONFIG.EMAIL_ID),
      style: styles.SupportMailText,
    }, { translate: false })
  }).current

  useEffect(() => {
    if (showBreakup) {
      Animated.timing(animatedValue, {
        toValue: isStatusDetailVisible ? 64 : 0,
        duration: 200,
        easing: Easing.out(Easing.ease),
        useNativeDriver: false,
      }).start()
    }
  }, [isStatusDetailVisible])

  const TransactionItemFooter = () => showBreakup ? (
    <Animated.View style={{ height: animatedValue, opacity: animatedValue }}>
      <View style={styles.FooterContainer}>
      <View style={styles.ColumnContainer}>
        <CustomText style={styles.DeductionTitle}>Fee Deducted</CustomText>
        <CustomText style={styles.DeductionValue}>₹{addCommasToNumber(transaction.feeDeducted) || 0}</CustomText>
      </View>
      <View style={styles.ColumnContainer}>
        <CustomText style={styles.DeductionTitle}>TDS Deducted</CustomText>
        <CustomText style={styles.DeductionValue}>₹{addCommasToNumber(transaction.tdsDeducted) || 0}</CustomText>
      </View>
      <View style={styles.AmountCreditContainer}>
        <View>
          <CustomText style={styles.DeductionTitle}>Net Payable</CustomText>
          <CustomText style={styles.DeductionValue}>₹{addCommasToNumber(transaction.creditedAmount) || 0}</CustomText>
        </View>
      </View>
    </View>
    </Animated.View>
  ) : null

  return (
    <CardView key={transaction.transId} style={styles.CardContainer}>
      <View style={styles.ContentContainer}>
        <View style={styles.TextContainer}>
          <CustomText numberOfLines={1} style={styles.LeftText}>{transaction.transId}</CustomText>
          <CustomText numberOfLines={1} style={styles.RightText}>{getFormattedDate(transaction.date, DATE_FORMAT.MMM_D_YYYY_HH_MM_AMPM)}</CustomText>
        </View>
        <View style={styles.CardContent}>
          <View>
            <CustomText numberOfLines={1} style={styles.LeftTextType}>{transaction.subType}</CustomText>
            <CustomTouchableOpacity
              disabled={!statusConfig.isStatusTouchable || !transaction.isFraud}
              onPress={onStatusPress}
              style={[styles.LeftTextStatusContainer, { backgroundColor: statusConfig.backgroundColor }]}
            >
              <CustomText numberOfLines={1} style={styles.LeftTextStatus}>{statusConfig.statusLabel || transaction.status}</CustomText>
            </CustomTouchableOpacity>
          </View>

          <View style={styles.DepositCodeContainer}>
            <DepositCode depositCode={transaction.depositCode}/>
            <DropDownArrow
              label={statusConfig.dropDownLabel}
              isVisible={statusConfig.showDropDown || showBreakup || (transaction.subType === 'Deposit' && transaction.status === 'Failed' && transaction.gatewayId)}
              isStatusDetailVisible={isStatusDetailVisible}
              onPress={() => setStatusDetailVisible(!isStatusDetailVisible)}
            />
          </View>

          <View>
            <View style={styles.AmountContainer}>
              {isReward ? <RewardsStar width={14} height={14} /> : null}
              <CustomText style={isReward ? styles.RewardBalanceText : styles.BalanceText}>
                {'\u20B9'}{convertNumberToCommasKLC(transaction.amount, false, true)}
              </CustomText>
            </View>
            {
              (statusConfig.showRevert && !transaction.isFraud) &&
              <CustomButton onPress={() => onRevertPress(transaction.transId, transactionType)} title={'Revert'} />
            }
          </View>
        </View>
        {
          isStatusDetailVisible && (transaction.tournament || transaction.isFraud || statusConfig.showDropDown)
            ? <TransactionStatusBreakup data={statusConfig} transaction={transaction} />
            : null
        }
        {
          isStatusDetailVisible && (transaction.subType === 'Deposit' && transaction.gatewayId)
            ? <CustomText style={styles.SubLabelText}>{`Transaction ID: ${transaction.gatewayId}`}</CustomText>
            : null
        }
      </View>

      <TransactionItemFooter />

    </CardView>
  )
}
