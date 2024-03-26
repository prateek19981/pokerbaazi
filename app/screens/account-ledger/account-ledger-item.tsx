import { useTheme } from '@theme'
import { makeStyles } from './account-ledger-item.styles'
import { View } from 'react-native'
import { CustomText, CustomView } from '@components'
import DepositSuccessIcon from '../cashier-transactions-v2/components/transaction-list-item-v2/assets/deposit-success-icon.svg'
import WithdrawSuccessIcon from '../cashier-transactions-v2/components/transaction-list-item-v2/assets/withdraw-success.svg'
import ErrorInfoIcon from '../../components/transactions-cta-modal/assets/error-info-icon.svg'
import { addCommasToNumber, DATE_FORMAT, getFormattedDate } from '@utils'
import React from 'react'
import AmountIncrease from '../../assets/svgs/amount-increase.svg'
import AmountDecrease from '../../assets/svgs/amount-decrease.svg'

export const AccountLedgerItem = (props) => {
  const { colors } = useTheme()
  const styles = makeStyles(colors)

  const isDeposit = props.transactionType === 'DEPOSIT'
  const amountSign = isDeposit ? '+' : '-'

  const renderField = ({ name = '', value = 0, amountStatus = '' }) => {
    return (
      <View style={styles.FieldContainer}>
        <CustomView style={styles.FieldContainerRow}>
          <CustomText numberOfLines={1} style={styles.FieldValue}>
            ₹{addCommasToNumber(+value)}
          </CustomText>
          {amountStatus !== '' && (amountStatus === 'down' ? <AmountDecrease /> : <AmountIncrease />)}
        </CustomView>
        <CustomText style={styles.FieldName}>{name}</CustomText>
      </View>
    )
  }
  const nameMapping = {
    DEPOSIT: 'Deposit Successful',
    WITHDRAWAL: 'Withdraw Successful',
    AFFILIATE_TRANSFER: 'Affiliate Transfer',
    LEDGER_RESET: 'Ledger Reset',
  }
  const itemLogo = {
    DEPOSIT: <DepositSuccessIcon />,
    WITHDRAWAL: <WithdrawSuccessIcon />,
    LEDGER_RESET: <ErrorInfoIcon height={40} width={40} />,
  }
  return (
    <CustomView style={styles.Container}>
      <View style={styles.ItemHeader}>
        {itemLogo[props.transactionType] || <DepositSuccessIcon />}
        <View style={styles.HeaderTitle}>
          <CustomText style={styles.HeaderTitleText}>{nameMapping[props.transactionType]}</CustomText>
          <CustomText style={styles.HeaderSubTitleText}>{getFormattedDate(props.date, DATE_FORMAT.MMM_D_YYYY_HH_MM_AMPM)}</CustomText>
        </View>
        {props.transactionType !== 'LEDGER_RESET' && (
          <CustomText style={[styles.HeaderAmountText, isDeposit && styles.DepositAmountText]}>{`${amountSign}₹${addCommasToNumber(
            +props.transactionAmount,
          )}`}</CustomText>
        )}
      </View>
      <View style={styles.ItemBody}>
        <View style={styles.ItemBodyFieldsContainer}>
          {renderField({ name: 'Total Deposits', value: props.totalDeposits, amountStatus: props.totalDepositFlag })}
          {renderField({ name: 'Total Withdrawals', value: props.totalWithdrawals, amountStatus: props.totalWithdrawFlag })}
        </View>
        <View style={styles.ItemBodyFieldsContainer}>
          {renderField({
            name: 'TDS free withdrawals upto',
            value: props.totalEligibleAmountWithoutTax,
            amountStatus: props.totalExemptionFlag,
          })}
          {renderField({
            name: 'Total Withdrawals with TDS',
            value: props.totalTaxableWithdrawals,
            amountStatus: props.totalTaxableWithdrawFlag,
          })}
        </View>
      </View>
    </CustomView>
  )
}
