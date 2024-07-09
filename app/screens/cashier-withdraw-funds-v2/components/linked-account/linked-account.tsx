import React from 'react'
import { CustomLottieView, CustomText, CustomTouchableOpacity, CustomView, LinkUpiTile, UnderVerificationBadge } from '@components'
import { ACCOUNT_STATUS, getBankIcon, KYC_DOC_STATUS, KYC_PAYMENT_METHODS, WithdrawType } from '@constants'
import { secureMobileNo } from '@utils'
import { Lotties, SVGS } from '@assets'
import { Divider } from '../divider'
import { useTheme } from '@theme'
import { makeStyles } from './linked-account.styles'
import { useStores } from '@models'
import { useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'

export type LinkedAccountProps = {
  withdrawalAmount: string
  withdrawState: any
}

export const LinkedAccount = observer((props: LinkedAccountProps) => {
  const { withdrawState, withdrawalAmount } = props
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const store = useStores()
  const navigation = useNavigation()
  const { account: bankDetails, personalInformation } = store.UserStore
  const { upiTransactionAmountLimit } = store.WithDrawStore
  const fullName =
    personalInformation.firstName &&
    `${personalInformation.firstName !== 'none' ? personalInformation.firstName : ''} ${
      personalInformation.lastName !== 'none' ? personalInformation.lastName : ''
    }`

  const showWithdrawUpiBadge = store.AppStaticConfigStore?.cashierConfig?.showWithdrawUpiBadge || false
  const verifiedUpi = bankDetails?.upiStatus === KYC_DOC_STATUS.SUCCESS ? bankDetails?.upi : ''
  const isDefaultMethodPending =
    bankDetails.defaultMethod === 'upi'
      ? bankDetails?.upiStatus === ACCOUNT_STATUS.PENDING
      : bankDetails?.bankStatus === ACCOUNT_STATUS.PENDING
  const upiDisableOpacityStyle = { opacity: 0.2 }

  const CustomBankIcon = getBankIcon(String(bankDetails?.ifscCode).substring(0, 4))

  const bankName = bankDetails?.bankName ? bankDetails?.bankName + '\n' : ''

  const isInvalidBank = bankDetails?.defaultMethod === 'bank' && bankDetails?.invalidBank
  const isUpiLimitExceeded = () => {
    return Number(withdrawalAmount) > upiTransactionAmountLimit
  }

  const isFTWUser = !(bankDetails?.upiStatus === ACCOUNT_STATUS.SUCCESS || bankDetails?.bankStatus === ACCOUNT_STATUS.SUCCESS)
  const isUPIDefault = () => {
    return bankDetails.defaultMethod === 'upi'
  }

  if (isFTWUser) return null
  return (
    <>
      <CustomView style={styles.PaymentModeContainer} testID="cashier-withdrawal-funds-default-payment-mode">
        <CustomView style={[styles.CommonPadding, styles.SectionUnderlined, isInvalidBank && styles.DisableState]}>
          <CustomText style={styles.SectionHeading}>{'Linked Account'}</CustomText>
        </CustomView>

        <CustomView style={[styles.CommonPadding, styles.CenteredRow, styles.SectionContainer]}>
          {isUPIDefault() ? (
            <CustomView style={styles.UpiIconContainer}>{isDark ? <SVGS.UpiIcon /> : <SVGS.UpiBlackIcon />}</CustomView>
          ) : (
            <CustomView style={[styles.BankIconContainer, isInvalidBank && styles.DisableState]}>
              <CustomBankIcon fill={isDark ? 'white' : colors.palette.black212} />
            </CustomView>
          )}
          <CustomText
            style={[
              styles.ModeTitle,
              withdrawState.type === WithdrawType.UPI_LIMIT_EXCEED && upiDisableOpacityStyle,
              isInvalidBank && styles.DisableState,
            ]}
          >
            {isUPIDefault() ? (bankDetails.upiAccountHolderName || fullName) + '\n' : bankName}
            <CustomView style={styles.FlexDirectionRow}>
              <CustomText style={styles.AccountNo}>
                {isUPIDefault() ? bankDetails.upi : secureMobileNo(bankDetails.accountNumber, 0, 4)}
              </CustomText>
              <SVGS.VerifiedIcon height={18} width={18} />
            </CustomView>
          </CustomText>
          {isDefaultMethodPending ? (
            <UnderVerificationBadge />
          ) : (
            <CustomTouchableOpacity
              onPress={() => navigation.navigate('CashierWithdrawPaymentMode', { upiDisabled: isUpiLimitExceeded() })}
              hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
              style={styles.CenteredRow}
            >
              {withdrawState.type === WithdrawType.UPI_LIMIT_EXCEED && (
                <CustomLottieView style={styles.LottieContainer} source={Lotties.PulsingCircle} autoPlay={true} loop={false} />
              )}
              <CustomText style={styles.ChangeText}>Change</CustomText>
            </CustomTouchableOpacity>
          )}
        </CustomView>
        {isInvalidBank && (
          <CustomView style={styles.InvalidBankAccountContainer}>
            <SVGS.ErrorIcon />
            <CustomText style={styles.InvalidBankAccountText}>{'Invalid Bank Account'}</CustomText>
          </CustomView>
        )}
      </CustomView>

      {showWithdrawUpiBadge && !(verifiedUpi || bankDetails?.upiStatus === ACCOUNT_STATUS.PENDING) && (
        <CustomView>
          <Divider />
          <LinkUpiTile
            containerStyle={styles.LinkUpiTileContianer}
            onActionPress={() => navigation.navigate('CashierEditPaymentMode', { selectedMode: KYC_PAYMENT_METHODS.UPI, editing: false })}
            animated={true}
          />
        </CustomView>
      )}
    </>
  )
})
