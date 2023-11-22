import React, { useEffect, useRef, useState } from 'react'
import { Linking, View } from 'react-native'
import Animated, { useAnimatedStyle, useSharedValue } from 'react-native-reanimated'

import { CustomButton, CustomText, CustomTouchableOpacity, Icon, CustomView, DepositBreakup, DepositBreakupGst, CardView } from '@components'
import { addCommasToNumber, animateTiming, DATE_FORMAT, downloadFile, getFormattedDate } from '@utils'
import { DIALOG_STATE, getTransactionStatusConfig, SNACKBAR_STATUS, TransactionStatus, TransactionSubType, TransactionType } from '@constants'
import { useTheme } from '@theme'
import { translate } from '@translate'
import { config } from '@config'
import { useStores } from '@models'

import { TransactionStatusBreakup } from '../transaction-status-breakup/transaction-status-breakup'
import ArrowUp from '../../assets/status-arrow-up.svg'
import ArrowDown from '../../assets/status-arrow-down.svg'
import RewardsStar from './assets/rewards-star.svg'

import { makeStyles } from './transaction-list-item.styles'
import { WithdrawTransactionStatusBreakup } from '../withdraw-transaction-status-breakup/withdraw-transaction-status-breakup'
import Collapsible from 'react-native-collapsible'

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

const TransactionItemFooter = ({ transaction, showBreakup, showCashBreakup, isStatusDetailVisible, feeType }) => {

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const animatedValue = useSharedValue(0)

  useEffect(() => {
    animateTiming(animatedValue, isStatusDetailVisible ? 1 : 0, { duration: 200 })
  }, [isStatusDetailVisible])

  const detailsStyle = useAnimatedStyle(() => {
    return {
      opacity: animatedValue.value,
      height: animatedValue.value * (showCashBreakup ? 140 : 60)
    }
  })

  return (
    <Animated.View style={detailsStyle}>
      {showBreakup ? (
        <View style={styles.FooterContainer}>
          {transaction.feeDeducted > 0 && <View style={styles.ColumnContainer}>
            <CustomText style={styles.DeductionTitle}>{feeType || 'Fee Deducted'}</CustomText>
            <CustomText style={styles.DeductionValue}>₹{addCommasToNumber(transaction.feeDeducted) || 0}</CustomText>
          </View>}
          <View style={styles.ColumnContainer}>
            <CustomText style={styles.DeductionTitle}>TDS Deducted</CustomText>
            <CustomText style={styles.DeductionValue}>₹{addCommasToNumber(transaction.tdsDeducted) || 0}</CustomText>
          </View>
          <View style={styles.AmountDetailSeparator} />
          <View style={styles.AmountCreditContainer}>
            <View>
              <CustomText style={styles.DeductionTitle}>Net Payable</CustomText>
              <CustomText style={styles.DeductionValue}>₹{addCommasToNumber(transaction.creditedAmount) || 0}</CustomText>
            </View>
          </View>
        </View>
      ) : showCashBreakup ? (
        <View style={styles.CashbackContainer}>
          <View style={styles.RowContainer}>
            <CustomText style={styles.Title}>Coins Made</CustomText>
            <CustomText style={styles.Value}>₹{addCommasToNumber(transaction.coinsMade) || 0}</CustomText>
          </View>
          <View style={styles.RowContainer}>
            <CustomText style={styles.Title}>Cashback</CustomText>
            <CustomText style={styles.DeductionValue}>₹{addCommasToNumber(transaction.cashBack) || 0}</CustomText>
          </View>
          <View style={[styles.RowContainer, styles.MarginTop]}>
            <CustomText style={styles.Title}>Less:</CustomText>
          </View>
          <View style={styles.RowContainer}>
            <CustomText style={styles.Title}>Leaderboard Winnings</CustomText>
            <CustomText style={styles.DeductionValue}>₹{addCommasToNumber(transaction.lbWinnings) || 0}</CustomText>
          </View>
          <View style={styles.RowContainer}>
            <CustomText style={styles.Title}>Adjusted Cashback</CustomText>
            <CustomText style={styles.DeductionValue}>₹{addCommasToNumber(transaction.adjustedCashBack) || 0}</CustomText>
          </View>
          <View style={[styles.RowContainer, styles.MarginTop]}>
            <CustomText style={[styles.Title, styles.NetTitle]}>Net Cashback</CustomText>
            <CustomText style={[styles.Value, styles.NetTitle]}>₹{addCommasToNumber(transaction.netCashBack) || 0}</CustomText>
          </View>
        </View>
      ) : null}
    </Animated.View>
  )
}

export const TransactionListItem = (props: TransactionListItemProps) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const store = useStores()

  const { transaction, transactionType, onRevertPress } = props
  const [isStatusDetailVisible, setStatusDetailVisible] = useState(false)
  const [showDepositBreakup, setShowDepositBreakup] = useState(false)
  const statusConfig = getTransactionStatusConfig(transactionType, transaction.status, transaction.transType || transaction.creditedAs)

  const { gstApplicableOnDeposit = false, processingFee = 0 } = transaction || {}
  const isSubTypeDeposit = transaction.subType === TransactionSubType.DEPOSIT
  const isReward = transactionType === TransactionType.REWARDS
  const isDeposit = transactionType === TransactionType.DEPOSIT
  const isTourneyRefund = transactionType === TransactionType.TOURNEY_WIN_REFUND
  const isDepositNeft = isDeposit && transaction?.gatewayFees?.totalAmountWithFeeGst === 0 // gateway breakup null case.
  const isTourneyRefundWithGst = (isTourneyRefund && transaction.subType === TransactionSubType.WINNINGS && processingFee)

  const showBreakup = statusConfig.showBreakup && (transaction.feeDeducted || transaction.tdsDeducted || transaction.creditedAmount)
  const showCashBreakup = statusConfig.showCashBreakup && (transaction.coinsMade || transaction.cashBack || transaction.lbWinnings || transaction.netCashBack)
  const addIndianLocaleToNumber = (number:number) => {
    return number.toLocaleString('en-In')
  }
  const amount = addIndianLocaleToNumber(isTourneyRefundWithGst ? transaction.winningAmount : (transaction.netCashBack || transaction.amount))

  const onStatusPress = useRef(() => {
    store.ToasterStore.showDialog({
      id: transactionType,
      status: DIALOG_STATE.REQUESTED,
      header: translate('accountApi.fraudWithdrawHeader'),
      message: translate('accountApi.fraudWithdrawMessage').replace('__SUPPORT_MAIL__', config.SUPPORT_CONFIG.EMAIL_ID),
      style: styles.SupportMailText,
    }, { translate: false })
  }).current

  const showBreakupIncaseOfWithdraw = (status) => {
    status = status.trim().toUpperCase().replaceAll(/[ -]/g, '_')
    return status === TransactionStatus.SUCCESS || status === TransactionStatus.APPROVED
  }

  const showDownloadSuccess = () => {
    const snackbarData = { id: 'depositTransactionListItem', status: SNACKBAR_STATUS.SUCCESS, error: 'invoice.downloadSuccess' }
    store.ToasterStore.showSnackbar(snackbarData)
  }

  const showDownloadFailed = () => {
    const snackbarData = { id: 'depositTransactionListItem', status: SNACKBAR_STATUS.ERROR, error: 'invoice.downloadFailed' }
    store.ToasterStore.showSnackbar(snackbarData)
  }

  const downloadInvoice = async (txnId, progressCallback) => {
    const url = await store.PaymentStore.getGstInvoiceUrl(txnId)
    if (!url) {
      showDownloadFailed()
      return
    }
    const supported = await Linking.canOpenURL(url)
    if (supported) {
      Linking.openURL(url)
    } else {
      (async () => {
        const isDownloadSuccessful = await downloadFile(url, progressCallback)
        if (isDownloadSuccessful) {
          showDownloadSuccess()
        } else {
          showDownloadFailed()
        }
      })()
    }
  }

  const getFeeType = () => {
    if (transactionType !== TransactionType.WITHDRAWALS) return ''
    if (transaction.isRefunded) {
      return 'Fee Refunded'
    }
    return transaction.feeType === 'instant_withdraw_fee' ? 'Fee' : transaction.feeType === 'normal_withdraw_fee' ? 'Fee' : transaction.feeType === 'deposit_fee' ? 'Deposit Fee' : ''
  }

  const toggleBreakupVisiblity = () => setShowDepositBreakup((val) => !val)
  return (
    <CardView key={transaction.transId} style={styles.CardContainer}>
      <View style={styles.ContentContainer}>
        <View style={styles.TextContainer}>
          <CustomText numberOfLines={1} style={styles.LeftText}>
            {transaction.transId}
          </CustomText>
          <CustomText numberOfLines={1} style={styles.RightText}>
            {getFormattedDate(transaction.date, DATE_FORMAT.MMM_D_YYYY_HH_MM_AMPM)}
          </CustomText>
        </View>
        <View style={styles.CardContent}>
          <View style={styles.TransactionRow}>
            <View style={styles.TypeContainer}>
              <CustomText numberOfLines={1} style={styles.LeftTextType}>
                {transaction.subType}
              </CustomText>
            </View>
            <View style={styles.AmountContainer}>
              {isReward ? <RewardsStar width={14} height={14} /> : null}
              <CustomText style={isReward ? styles.RewardBalanceText : styles.BalanceText}>
                {translate('common.rupee')} {amount}
              </CustomText>
            </View>
          </View>
          <View style={styles.TransactionRow}>
            <CustomTouchableOpacity
              disabled={!statusConfig.isStatusTouchable || !transaction.isFraud}
              onPress={onStatusPress}
              style={[styles.LeftTextStatusContainer, { backgroundColor: statusConfig.backgroundColor }]}
            >
              <CustomText numberOfLines={1} style={styles.LeftTextStatus}>
                {statusConfig.statusLabel || transaction.status}
              </CustomText>
            </CustomTouchableOpacity>

            {isDeposit && (gstApplicableOnDeposit || (isSubTypeDeposit && !isDepositNeft)) ? (
              <CustomTouchableOpacity style={styles.ViewDetailContainer} onPress={toggleBreakupVisiblity}>
                <CustomText style={styles.ViewDetailText}>{showDepositBreakup ? 'Hide Details' : 'View Details'}</CustomText>
                {showDepositBreakup ? (
                  <Icon name={'table-arrow-up'} size={12} color={colors.palette.greyA2} />
                ) : (
                  <Icon name={'table-arrow-down'} size={12} color={colors.palette.greyA2} />
                )}
              </CustomTouchableOpacity>
            ) : null}
            <View style={styles.FlexGap} />
            <View style={styles.DepositCodeContainer}>
              <DepositCode depositCode={transaction.depositCode} />
              <DropDownArrow
                label={statusConfig.dropDownLabel}
                isVisible={
                  !(isDeposit && isSubTypeDeposit) &&
                  (statusConfig.showDropDown ||
                    showBreakup ||
                    (isSubTypeDeposit && transaction.status === TransactionStatus.FAILED && transaction.gatewayId))
                }
                isStatusDetailVisible={isStatusDetailVisible}
                onPress={() => setStatusDetailVisible(!isStatusDetailVisible)}
              />
            </View>

            {!isDeposit && ((statusConfig.showRevert && !transaction.isFraud) ? (
              <CustomButton
                style={styles.RevertContainer}
                onPress={() => onRevertPress(transaction.transId, transactionType)}
                title={'Revert'}
              />
            ) : <CustomView style={styles.RevertContainer} />)}
          </View>
          <View style={styles.DepositContainerMargin}>
            <Collapsible collapsed={!(isDeposit && showDepositBreakup)}>
            {
              gstApplicableOnDeposit
                ? <DepositBreakupGst data={transaction} isDownloadInvoice={true} downloadInvoice={downloadInvoice} />
                : <DepositBreakup data={transaction} />
              }
            </Collapsible>
          </View>
        </View>
        {isStatusDetailVisible && (transaction.tournament || (transaction.isFraud && transactionType !== TransactionType.WITHDRAWALS) || statusConfig.showDropDown) ? (
          transactionType === TransactionType.WITHDRAWALS ? <WithdrawTransactionStatusBreakup data={statusConfig} transaction={transaction} />
            : <TransactionStatusBreakup data={statusConfig} transaction={transaction} />
        ) : null}
        {isStatusDetailVisible && isSubTypeDeposit && transaction.gatewayId ? (
          <CustomText style={styles.SubLabelText}>{`Transaction ID: ${transaction.gatewayId}`}</CustomText>
        ) : null}
      </View>

      {(showBreakup || showCashBreakup) &&
      (!(transactionType === TransactionType.WITHDRAWALS) ||
        (transactionType === TransactionType.WITHDRAWALS && showBreakupIncaseOfWithdraw(transaction.status))) ? (
        <TransactionItemFooter
          transaction={transaction}
          showBreakup={showBreakup}
          showCashBreakup={showCashBreakup}
          isStatusDetailVisible={isStatusDetailVisible}
          feeType={getFeeType()}
        />
          ) : null}
    </CardView>
  )
}
