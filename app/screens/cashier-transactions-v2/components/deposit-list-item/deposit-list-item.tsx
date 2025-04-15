import { CashierTransactionListItem, CustomImageBackground, CustomText, CustomView } from '@components'
import { TransactionType, getTransactionDetailIconType, isTransactionFailed, isTransactionInProgress, isTransactionSuccess, shouldFetchTransactionStatus } from '@constants'
import { useTheme } from '@theme'
import React, { useState } from 'react'
import { makeStyles } from './deposit-list-item.styles'
import { SVGS, getImage } from '@assets'
import DepositTimer from '../deposit-timmer/deposit-timmer'
import { TransactionIconConfig } from '../transaction-list-item'

interface DepositTransactionListItemProps {
  transaction: any
  transactionType: TransactionType
  cashierTransactionListItemData: ObjectType
  refreshTransactionListWithoutLoading: FunctionType
  status: string
  hasBoughtAicMembership?: boolean
}

export const DepositListItem = React.memo((props: DepositTransactionListItemProps) => {
  const { colors } = useTheme()
  const styles = makeStyles(colors)

  const { transaction, cashierTransactionListItemData, status, refreshTransactionListWithoutLoading, hasBoughtAicMembership = false } = props

  const depositCode = !isTransactionFailed(status) && transaction.depositCode

  const [isTimerRunning, setIsTimerRunning] = useState(false)
  const [showTimer, setShowTimer] = useState(shouldFetchTransactionStatus(transaction))

  const addIndianLocaleToNumber = (number: number) => number.toLocaleString('en-In')
  return (
    <>
      <CashierTransactionListItem
        title={cashierTransactionListItemData.title}
        transactionTime={cashierTransactionListItemData.time}
        amountText={cashierTransactionListItemData.amountText}
        amountSubText={cashierTransactionListItemData.amountSubText}
        amountType={cashierTransactionListItemData.amountType}
        isReward={cashierTransactionListItemData.isReward}
        customImage ={hasBoughtAicMembership ? 'image_aic_logo' : null}
        CustomIcon= {TransactionIconConfig.Deposit?.[getTransactionDetailIconType(status)]}
      />

      {(isTransactionFailed(status)
        ? (
          <CustomView style={styles.FailedTextContainer}>
            <CustomText style={styles.FailedText}>
              {`If money was deducted from your bank account, kindly contact your bank${transaction.paymentGatewayTxnId ? ' with the Transaction ID' : ''}.`}
            </CustomText>
          </CustomView>
        )
        : ((transaction.paymentMethod !== 'NA' && isTransactionInProgress(status)) || !isTransactionInProgress(status)) && (
          <CustomView style={styles.BottomContainer}>
            <CustomView style={styles.BankDetailsContainer}>
              {transaction.paymentMethod !== 'NA' && <CustomText style={[styles.BankDetailsSubText, isTransactionInProgress(status) && styles.TextAlignCenter]}>
                {isTransactionSuccess(status) ? 'Paid via ' : 'Paying via '}
                <CustomText style={styles.FontMedium}>{hasBoughtAicMembership ? transaction.paidMode : transaction.paymentMethod }</CustomText>
              </CustomText>}
              {isTransactionSuccess(status) && transaction.paymentMethod !== 'NA' &&
            <CustomView style={styles.BankDetailSeparator} />}
              {isTransactionSuccess(status) &&
            <CustomText style={[styles.BankDetailsSubTextRight, transaction.paymentMethod === 'NA' && styles.TextAlignCenter]}>
              {'Closing Bal. '}
              <CustomText style={styles.FontMedium}>{'₹'}{addIndianLocaleToNumber(transaction.balance)}</CustomText>
            </CustomText>
              }
            </CustomView>
          </CustomView>
        ))}

      {!!depositCode && (
        <CustomImageBackground source={getImage('deposit_code_background')} style={styles.DepositCodeBackground} resizeMode={'stretch'}>
          <SVGS.OfferIconNew />
          <CustomText style={styles.DepositCode}>{depositCode}</CustomText>
        </CustomImageBackground>
      )}

      {showTimer && <DepositTimer transaction={transaction} source={'item'} refreshTransactionListWithoutLoading={refreshTransactionListWithoutLoading} setIsTimerRunning={setIsTimerRunning} isTimerRunning={isTimerRunning} setShowTimer={setShowTimer} />}
    </>
  )
})
