import { SVGS } from '@assets'
import { BetterInput, CustomButton, CustomLinearGradient, CustomText, CustomTouchableOpacity, CustomView, Icon } from '@components'
import { config } from '@config'
import { ACCOUNT_STATUS, DIALOG_STATE, WithdrawType } from '@constants'
import { useStores } from '@models'
import { useTheme } from '@theme'
import { addCommasToNumber, convertNumberToCommasKLC, formatNumber, TRACK_EVENTS, trackEventCleverTap } from '@utils'
import { observer } from 'mobx-react-lite'
import React, { ReactElement, useState } from 'react'
import { Keyboard, View } from 'react-native'
import Collapsible from 'react-native-collapsible'
import { Summary } from '../../../cashier-balance-details/components/summary/summary'
import DailyTransactionLimitProgress from '../daily-transaction-limit-progress/daily-transaction-limit-progress'
import { Divider } from '../divider'
import { PopUpForWithdrawLimits } from '../pop-up-withdraw-limits'
import { TdsApplicableComponent } from '../tds-applicable-component'
import { makeStyles } from './withdraw-header.styles'

interface withdrawStateType {
  type: WithdrawType
  note: string
  error: string
  instantWithdraw: boolean
  normalWithdraw: boolean
}
export type WithdrawHeaderProps = {
  screenId: string
  withdrawState: withdrawStateType
  withdrawalAmount: string
  setWithdrawalAmount: FunctionType
  onClickWithdraw: FunctionType
  setIsInfoModalVisible?: (value: boolean) => void
  tdsExemptedCurrentBalance: number
}

export const WithdrawHeader = observer((props: WithdrawHeaderProps) => {
  const { screenId, withdrawState, withdrawalAmount, setWithdrawalAmount, onClickWithdraw, setIsInfoModalVisible, tdsExemptedCurrentBalance } = props
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const [commaSepratedAmount, setCommaSepratedAmount] = useState('')
  const [isInputFocused, setIsInputFocused] = useState(false)
  const store = useStores()
  const {
    perTransactionAmountLimit,
    dailyTransactionAmountLimit,
    dailyTransactionAmountLimitUsed,
    instantWithdrawalAvailableCount,
    minimumWithdrawLimit: minimumWithdrawAllowed,
    isEligibleForDailyFirstFreeWithdrawal,
    withdrawalCountLimits
  } = store.WithDrawStore

  const isNewWithdrawApi = store.AppStaticConfigStore.cashierConfig.isNewWithdrawApi

  const { withdrawableAmount } = store.CashierStore
  const { account: bankDetails } = store.UserStore
  const withdrawCountLimitThreshold = store.AppStaticConfigStore?.cashierConfig?.withdrawCountLimitsConfig?.withdrawCountLimitThreshold || 3

  const isInvalidBank = bankDetails?.defaultMethod === 'bank' && bankDetails?.invalidBank
  const introducingGradient = isDark ? [colors.palette.blueA48, colors.palette.blueA48] : [colors.palette.blue4A, colors.palette.blue3A0]

  const openBalanceSummary = (): void => {
    trackEventCleverTap(TRACK_EVENTS.WITHDRAWAL_BALANCE_BUTTON_INFO, store.AuthStore, {}, true, true)
    store.ToasterStore.showDialogWithView({
      id: screenId,
      status: DIALOG_STATE.NONE,
      header: 'accountApi.balanceSummaryInfoHeader',
      renderCustomView: () => <Summary />
    })
  }

  const onChangeWithdrawalAmount = (text: string): void => {
    let transformedString = text.split(',').join('')
    if (transformedString.length > 6) {
      transformedString = transformedString.substring(0, 6)
    }
    const strToNum = parseInt(transformedString)
    const num = isNaN(strToNum) ? 0 : strToNum
    if (num > 0) {
      setWithdrawalAmount(num.toString())
      setCommaSepratedAmount(formatNumber(num))
    } else {
      setWithdrawalAmount('')
      setCommaSepratedAmount('')
    }
  }

  const isExhaustedWithdrawCounts = (): boolean | null => {
    const instantLimits = withdrawalCountLimits?.instant
    const standardLimits = withdrawalCountLimits?.standard
    return withdrawalCountLimits && +instantLimits?.least_available?.available < 1 && +standardLimits?.least_available?.available < 1
  }

  const isExhaustedStandardWithdrawCounts = (): boolean | null => withdrawalCountLimits && +withdrawalCountLimits?.standard?.least_available?.available < 1

  const isLowWithdrawCounts = (): boolean | null => {
    const instantLimits = withdrawalCountLimits?.instant
    const standardLimits = withdrawalCountLimits?.standard
    return (
      withdrawalCountLimits &&
      (+instantLimits?.least_available?.available < withdrawCountLimitThreshold ||
        +standardLimits?.least_available?.available < withdrawCountLimitThreshold)
    )
  }

  const isInstantWithdrawLimitExhaustedInitially = (): boolean => (
    !instantWithdrawalAvailableCount ||
    perTransactionAmountLimit < minimumWithdrawAllowed ||
    dailyTransactionAmountLimit - dailyTransactionAmountLimitUsed < minimumWithdrawAllowed
  )

  const openWithdrawLimitsPopup = (): void => {
    Keyboard.dismiss()
    store.ToasterStore.showDialogWithView({
      id: screenId,
      status: DIALOG_STATE.SETTINGS,
      header: 'accountApi.WithdrawLimitsPopupHeader',
      style: styles.SupportMailText,
      renderCustomView: PopUpForWithdrawLimits
    })
  }

  const renderWithdrawLimitValidations = (): ReactElement => (
    <Collapsible collapsed={!(isExhaustedWithdrawCounts() || (isLowWithdrawCounts() && !isInputFocused && !withdrawalAmount))}>
      <CustomView style={styles.WithdrawLimitContainer}>
        <CustomView>
          <CustomView
            style={[styles.WithdrawLimitValidationContainer, isExhaustedWithdrawCounts() && styles.WithdrawLimitExhaustedBorder]}
          >
            <CustomText style={styles.WithdrawLimitValidationText}>
              {isExhaustedWithdrawCounts() ? 'You have exhausted your withdrawal counts' : 'You have last few withdrawals left'}
            </CustomText>
            <CustomTouchableOpacity onPress={openWithdrawLimitsPopup} style={styles.CenteredRow}>
              <CustomText style={styles.WithdrawLimitActionText}>{'Know More'}</CustomText>
              <Icon name={'table-arrow-up'} size={12} color={colors.palette.blueF7} style={styles.RightIcon} />
            </CustomTouchableOpacity>
            <CustomView style={styles.WithdrawLimitTrinagleContainer}>
              <CustomView
                style={[styles.WithdrawLimitTriangle, isExhaustedWithdrawCounts() && styles.WithdrawLimitExhaustedBorderBottom]}
              />
              <CustomView style={styles.WithdrawLimitTriangleInside} />
            </CustomView>
          </CustomView>
        </CustomView>
      </CustomView>
    </Collapsible>
  )

  const isUPIDefault = (): boolean => bankDetails.defaultMethod === 'upi'

  const onWithdraw = (): void => {
    Keyboard.dismiss()
    trackEventCleverTap(
      TRACK_EVENTS.WITHDRAWAL_ATTEMPT,
      store.AuthStore,
      { payment_mode: isUPIDefault() ? 'upi' : 'bank', amount: Number(withdrawalAmount) },
      true,
      true
    )
    if (ACCOUNT_STATUS.PENDING === bankDetails.bankStatus && ACCOUNT_STATUS.PENDING === bankDetails.upiStatus) {
      store.ToasterStore.showDialog({
        status: DIALOG_STATE.NONE,
        header: 'cashier.bothBankAndUpiPending',
        message: 'cashier.bothBankAndUpiPendingDescription',
        buttons: [{ actionText: 'Okay', action: (): null => null }],
        dynamicValues: { message: { __SUPPORT_MAIL__: config.SUPPORT_CONFIG.EMAIL_ID } }
      })
      return
    }
    onClickWithdraw()
  }

  return (
    <>
      {isEligibleForDailyFirstFreeWithdrawal && instantWithdrawalAvailableCount > 0 && (
        <CustomLinearGradient colors={introducingGradient} style={styles.IntroducingContainer} useAngle={true} angle={90}>
          <SVGS.ThunderBoltIcon width={12} height={14.5} />
          <CustomText style={styles.IntroducingText}>
            {'Your first instant withdrawal of the day is '}
            <CustomText style={styles.IntroducingSubText}>{'FREE!'}</CustomText>
          </CustomText>
        </CustomLinearGradient>
      )}
      <TdsApplicableComponent />

      <CustomView style={styles.CommonPadding}>
        <CustomView style={styles.WithdrawableBalanceContainer} testID="cashier-withdraw-funds-withdrawable-balance">
          <View style={styles.WithdrawalAvailableBalance}>
            <CustomText style={styles.WithdrawalAvailableBalanceText3}>Withdrawable Balance</CustomText>
            <CustomTouchableOpacity onPress={openBalanceSummary}>
              <Icon name={'info-icon-cashier'} size={16} style={styles.InfoIcon} color={colors.palette.greyA2} />
            </CustomTouchableOpacity>
          </View>
          <CustomText style={styles.WithdrawableBalance}>₹{convertNumberToCommasKLC(withdrawableAmount, false, true)}</CustomText>
        </CustomView>

        <CustomView style={styles.WithdrawalInputBoxContainer}>
          <CustomView testID="cashier-withdraw-funds-enter-amount" style={styles.WithdrawInputContainer}>
            <CustomView style={[
              styles.WithdrawInputSubContainer,
              tdsExemptedCurrentBalance <= 0 && styles.WithdrawInputSubContainerNoTDS
            ]}>
              <BetterInput
                maxLength={8}
                onChangeText={onChangeWithdrawalAmount}
                onSubmitEditing={() => {
                  Keyboard.dismiss()
                }}
                placeholderStyle={styles.placeHolderStyle}
                value={commaSepratedAmount}
                containerStyle={[
                  styles.WithdrawInput,
                  !isInvalidBank &&
                  (isExhaustedWithdrawCounts()
                    ? styles.WithdrawLimitExhaustedBorder
                    : isLowWithdrawCounts() && styles.WithdrawLimitLowCountBorder)
                ]}
                style={styles.InputStyle}
                isUnderline={false}
                placeholder={`Min. Amount ₹${minimumWithdrawAllowed}`}
                isAnimationRequired={false}
                keyboardType="number-pad"
                leftIcon={withdrawalAmount ? '₹' : ''}
                onFocus={() => setIsInputFocused(true)}
                onBlur={() => setIsInputFocused(false)}
              />
              {tdsExemptedCurrentBalance > 0 && isNewWithdrawApi && (
                <CustomView style={styles.TDSNoteContainer}>
                  <View style={styles.TDSNoteTextContainer}>
                    <CustomText style={styles.TDSNoteText}>TDS free withdrawals upto</CustomText>
                    <CustomTouchableOpacity onPress={() => setIsInfoModalVisible?.(true)}>
                      <Icon name={'info-icon-cashier'} size={16} style={styles.InfoIcon} color={colors.palette.greyA2} />
                    </CustomTouchableOpacity>
                  </View>
                  <CustomText style={styles.TDSBalance}>₹{addCommasToNumber(tdsExemptedCurrentBalance)}</CustomText>
                </CustomView>
              )}
            </CustomView>
            {!isInvalidBank && (
              <>
                {renderWithdrawLimitValidations()}
                {!(isExhaustedWithdrawCounts() || (isLowWithdrawCounts() && !withdrawalAmount && !isInputFocused)) && (
                  <CustomView style={styles.MarginTop}>
                    {withdrawState.error
                      ? (
                        <CustomText testID="cashier-withdraw-funds-input-messages" style={styles.WithdrawErrorText}>
                          {withdrawState.error}
                        </CustomText>
                      )
                      : (
                        withdrawState.note &&
                        !(
                          withdrawState.type === WithdrawType.INSTANT_WITHDRAW_LIMIT_EXHAUST &&
                          (isInstantWithdrawLimitExhaustedInitially() || isExhaustedStandardWithdrawCounts())
                        ) && (
                          <CustomText testID="cashier-withdraw-funds-input-messages" style={styles.WithdrawNoteText}>
                            {withdrawState.note}
                          </CustomText>
                        )
                      )}
                  </CustomView>
                )}
              </>
            )}
            {isInvalidBank && (
              <CustomView style={styles.MarginTop}>
                <CustomText testID="cashier-withdraw-funds-input-messages" style={styles.WithdrawErrorText}>
                  {'Invalid bank account! Change bank account to proceed'}
                </CustomText>
              </CustomView>
            )}
          </CustomView>
          <Divider />

          <CustomButton
            testID="cashier-withdraw-funds-withdraw-button"
            onPress={onWithdraw}
            title={'WITHDRAW'}
            type="solid"
            style={styles.ProceedButton}
            titleStyle={styles.ProceedButtonText}
            disabled={isInvalidBank || !(withdrawState.instantWithdraw || withdrawState.normalWithdraw) || isExhaustedWithdrawCounts()}
            disabledContainerStyle={styles.DisabledProceedButton}
            disabledTitleStyle={styles.DisabledProceedButtonText}
          />
        </CustomView>

        <DailyTransactionLimitProgress
          dailyTransactionAmountLimitUsed={dailyTransactionAmountLimitUsed}
          instantWithdrawalAvailableCount={instantWithdrawalAvailableCount}
          dailyTransactionAmountLimit={dailyTransactionAmountLimit}
          perTransactionAmountLimit={perTransactionAmountLimit}
        />
      </CustomView>
    </>
  )
})
