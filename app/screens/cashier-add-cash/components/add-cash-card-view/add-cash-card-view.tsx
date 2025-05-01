import React, { useState } from 'react'

import { useTheme } from '@theme'

import { AccountBlockedNudge, CustomButton, CustomImage, CustomReanimatedText, CustomText, CustomTouchableOpacity, CustomView, Icon } from '@components'
import { useStores } from '@models'
import { Keyboard } from 'react-native'
import { makeStyles } from './add-cash-card-view.styles'
import { observer } from 'mobx-react-lite'
import { useNavigation } from '@react-navigation/native'
import { addCommasToNumber, convertNumberToCommasKLC, formatNumber } from '@baazi-games/js-common-utils'
import { LimitType, SNACKBAR_STATUS } from '@constants'
import { getDifferenceInDays, TRACK_EVENTS, trackEventCleverTap } from '@utils'
import { DepositDynamicBreakup } from '../deposit-dynamic-breakup'
import { PaymentTextInput } from '../payment-text-input'
import { ZoomIn } from 'react-native-reanimated'
import { config } from '@config'
import { PokerBreakNudge } from '@components'
import { getImage } from '@assets'
import { AicMembershipCard } from '../aic-membership-card'

const ScreenId = 'Cashier.AddCash'

const getCommaSeparatedAmount = (text): string => {
  if (!text) return ''
  const transformedString = text.split(',').join('')
  const strToNum = parseInt(transformedString)
  const num = isNaN(strToNum) ? 0 : strToNum
  if (num > 0) {
    return formatNumber(num)
  } else {
    return ''
  }
}

export const AddCashCardView = observer(
  ({
    paymentMode,
    amount,
    goBackRoute,
    goBackRouteParams,
    amountPlaceholder,
    value,
    onChangeText,
    isLimitExceeded,
    isLimitExceededInitiallly,
    isKycVerified,
    isValidDepositAmount,
    appliedCodeError,
    setIsDepositLoading,
    isDepositLoading,
    setShowDepositBreakupModal,
    gatewayFeeComponent = {},
    isPokerBreakActive,
    pokerBreakEndTime,
    setRgStatus,
    isAccountBlocked
  }: any) => {
    const store = useStores()
    const navigation = useNavigation()

    const { colors, isDark } = useTheme()
    const styles = makeStyles(colors, isDark)
    const [showRupeeIcon, setShowRupeeIcon] = useState<boolean>(false)
    const [showLessAmountErrorMessage, setShowLessAmountErrorMessage] = useState<boolean>(amount > 0)
    const [commaSepratedAmount, setCommaSepratedAmount] = useState(getCommaSeparatedAmount(amount + ''))
    const {
      appliedDepositCode,
      minDepositForAppliedCode,
      amountSuggestions,
      depositLimits,
      gstRate,
      gstRefundRate,
      userGstCollectionRate,
      deductGstInTwoParts,
      isAicMembershipAdded,
      selectedAicPackage
    } = store.PaymentStore

    const { startShowRenewDays = 7 } = store.AppStaticConfigStore.aicConfig || {}

    const { aicMemberAPIData, aicPackageList } = store.AICStore

    const { available, consumed, availableCount, consumedCount, typeAmount, typeCount, perTxnLimit } = depositLimits
    const { suggestedAddCashAmounts } = store.AppStaticConfigStore
    const { minimumDeposit } = store.CashierStore
    const { birthdayMission = {} } = store.MissionsStore
    const isBirthdayMissionAvailable = !!Object.keys(birthdayMission).length

    const currencySymbol = '₹'

    const isDepositBlocked = isAccountBlocked || isPokerBreakActive

    const showAicComponent = (aicPackageList?.length > 0 && aicMemberAPIData?.aicMember && getDifferenceInDays(aicMemberAPIData?.membershipExpiryDate) < startShowRenewDays)

    const updateDepositAmount = (text: string): void => {
      let transformedString = text.split(',').join('')
      if (transformedString.length > 6) {
        transformedString = transformedString.substring(0, 6)
      }
      const strToNum = parseInt(transformedString)
      const num = isNaN(strToNum) ? 0 : strToNum
      if (num > 0) {
        onChangeText(num.toString())
        setCommaSepratedAmount(formatNumber(num))
      } else {
        onChangeText('')
        setCommaSepratedAmount('')
      }
    }

    const onAddCash = (): void => {
      Keyboard.dismiss()
      setIsDepositLoading(true)
      store.PaymentStore.updateDepositAmount(parseInt(value) || 0)
      if ((+value < minimumDeposit || +value < minDepositForAppliedCode) && !(isAicMembershipAdded && +value === 0)) {
        store.ToasterStore.showSnackbar({
          id: ScreenId,
          status: SNACKBAR_STATUS.ERROR,
          error: 'accountApi.addCashMinimumDepositValidation',
          dynamicValues: { AMOUNT: Math.max(minDepositForAppliedCode, minimumDeposit) }
        })
      } else {
        trackEventCleverTap(
          TRACK_EVENTS.DEPOSIT_ATTEMPT,
          store.AuthStore,
          {
            amount: store.PaymentStore.amount + (isAicMembershipAdded ? selectedAicPackage?.discountedPrice : 0),
            deposit_aic_membership_checked: isAicMembershipAdded,
            aic_plan_type: isAicMembershipAdded ? selectedAicPackage?.packageName : '',
            plan_value: isAicMembershipAdded ? selectedAicPackage?.discountedPrice : 0
          },
          true
        )
        navigation.navigate('CashierAddCashMethod', { goBackRoute, goBackRouteParams })
      }
      setIsDepositLoading(false)
    }

    const onInfoIconPress = (): void => {
      Keyboard.dismiss()
      setShowDepositBreakupModal(true)
    }

    const onClickErrorNudge = (): void => {
      if (isKycVerified) {
        navigation.navigate('DepositLimits')
      } else {
        trackEventCleverTap(TRACK_EVENTS.KYC_LIMIT_EXCEEDED, store.AuthStore, { source: store.NavigationState.currentRouteName || '' })
        navigation.navigate('DrawerKycWrapper')
      }
    }

    const renderAmountValidations: React.FC = () => {
      const isCountLimitExhausted = availableCount - consumedCount < 1
      const isError = isLimitExceeded || isLimitExceededInitiallly
      let errorMessageHeading = ''
      let errorMessageHeadingBoldPart = ''
      let errorMessageHeadingLastPart = ''
      let errorMessageSubHeading = ''
      if (isError) {
        if (isKycVerified) {
          if (isCountLimitExhausted) {
            errorMessageHeading = `${LimitType[typeCount]} transaction count limit exhausted`
            errorMessageSubHeading = ''
          } else {
            errorMessageHeading = isLimitExceededInitiallly
              ? `${LimitType[typeAmount]} transaction amount limit exhausted`
              : 'Deposit an amount upto '
            errorMessageHeadingBoldPart = !isLimitExceededInitiallly
              ? `₹${addCommasToNumber(Math.min(available - consumed, perTxnLimit))}`
              : ''
            errorMessageHeadingLastPart = !isLimitExceededInitiallly ? ' or increase your deposit limit' : ''
            errorMessageSubHeading = ''
          }
        } else {
          if (isCountLimitExhausted) {
            errorMessageHeading = 'Pre-KYC transaction count limit exhausted'
            errorMessageSubHeading = ''
          } else {
            errorMessageHeading = isLimitExceededInitiallly
              ? 'Pre-KYC transaction limit exhausted. Complete KYC to proceed.'
              : 'Deposit an amount upto '
            errorMessageHeadingBoldPart = !isLimitExceededInitiallly
              ? `₹${addCommasToNumber(Math.min(available - consumed, perTxnLimit))}`
              : ''
            errorMessageHeadingLastPart = !isLimitExceededInitiallly ? ' or complete your KYC' : ''
            errorMessageSubHeading = ''
          }
        }
      }

      if (!isValidDepositAmount && !isError) {
        return null
      }
      return (
        <CustomView
          style={[
            styles.AmountDetailsContainer,
            isLimitExceeded ? styles.ErrorBackground : isLimitExceededInitiallly && styles.ErrorBorderColor
          ]}
        >
          {!showAicComponent && (
            <CustomView style={styles.TriangleContainer}>
              <CustomView style={[styles.Triangle, isError && styles.TriangleError]} />
              <CustomView style={[styles.TriangleInside, isError && styles.TriangleInsideError]} />
            </CustomView>
          )}
          {isValidDepositAmount && (
            <CustomView>
              <CustomView style={styles.DepositBreakupContainer}>
                {
                  <DepositDynamicBreakup
                    userGstCollectionRate={userGstCollectionRate}
                    amount={value}
                    gstRate={gstRate}
                    gstRefundRate={gstRefundRate}
                    gatewayFee={gatewayFeeComponent}
                    paymentMode={!!paymentMode}
                    onInfoIconPress={onInfoIconPress}
                    deductGstInTwoParts={deductGstInTwoParts}
                    isAicMembershipAdded={isAicMembershipAdded}
                    selectedAicPackage={selectedAicPackage}
                  />
                }
              </CustomView>
            </CustomView>
          )}
          {isError && (
            <CustomView style={styles.ErrorContainer}>
              <CustomView style={styles.Flex}>
                <CustomText style={styles.ErrorHeading}>
                  {errorMessageHeading}
                  {errorMessageHeadingBoldPart && <CustomText style={styles.BoldText}>{errorMessageHeadingBoldPart}</CustomText>}
                  {errorMessageHeadingLastPart}
                </CustomText>
                {!!errorMessageSubHeading && <CustomText style={styles.ErrorSubHeading}>{errorMessageSubHeading}</CustomText>}
              </CustomView>
              {!isCountLimitExhausted && <CustomTouchableOpacity onPress={onClickErrorNudge} style={styles.Row}>
                <CustomText style={styles.ErrorActionText}>{isKycVerified ? 'Update Limit' : 'Complete KYC'}</CustomText>
                <Icon name={'table-arrow-up'} size={12} color={colors.palette.blueF7} style={styles.RightIcon} />
              </CustomTouchableOpacity>}
            </CustomView>
          )}
        </CustomView>
      )
    }

    const valueInNum = parseInt(value) || 0

    return (
      <CustomView>
        <CustomView style={[styles.WithdrawalInputBoxContainer, isLimitExceededInitiallly && styles.ErrorBorderColor, isDepositBlocked && styles.PokerBreakBackgroundColor]}>
          <CustomView testID="cashier-withdraw-funds-enter-amount" style={styles.WithdrawInputContainer}>
            <PaymentTextInput
              disabled = {isDepositBlocked}
              disabledInputStyle = {styles.Opacity1}
              maxLength={8}
              onChangeText={updateDepositAmount}
              onSubmitEditing={() => {
                Keyboard.dismiss()
              }}
              placeholderStyle={styles.placeHolderStyle}
              value={commaSepratedAmount}
              containerStyle={[styles.WithdrawInput, (isLimitExceeded || isLimitExceededInitiallly) && styles.InputErrorBorder, isDepositBlocked && styles.PokerBreakOpacity]}
              style={value ? styles.InputStyle : styles.placeHolderStyle}
              isUnderline={false}
              placeholder={amountPlaceholder}
              placeholderTextColor={colors.palette.grey909}
              isAnimationRequired={false}
              keyboardType="number-pad"
              leftIcon={
                (showRupeeIcon || !!valueInNum) && (
                  <CustomReanimatedText entering={ZoomIn} style={styles.InputRupeeIconStyle}>
                    <CustomText>{currencySymbol}</CustomText>
                  </CustomReanimatedText>
                )
              }
              contextMenuHidden={true}
              onFocus={() => setShowRupeeIcon(true)}
              onBlur={() => {
                setShowRupeeIcon(false)
                setShowLessAmountErrorMessage(true)
              }}
              setValue={onChangeText}
              returnKeyType={'done'}
              rightIcon={appliedDepositCode
                ? (<CustomView style={[styles.CouponAppliedContainer, appliedCodeError && styles.CouponAppliedErrorContainer]}>
                  <CustomText style={[styles.CouponApplied, appliedCodeError && styles.CouponAppliedError]}>{(!value && appliedDepositCode.length > 8) ? appliedDepositCode.substr(0, 6) + '...' : appliedDepositCode}</CustomText>
                  <CustomTouchableOpacity onPress={() => store.PaymentStore.updateAppliedDepositCode('')} style={[styles.CouponRemoveIconContainer, appliedCodeError && isDark && styles.CouponAppliedCrossError]}>
                    <Icon name={'header-cross'} size={10} color={appliedCodeError ? (isDark ? colors.palette.white : colors.palette.redD5) : colors.inverseBlackWhiteColor} />
                  </CustomTouchableOpacity>
                </CustomView>)
                : null}
              rightIconContainerStyle={styles.CouponAppliedContainerStyle}
            />
            {isBirthdayMissionAvailable && <CustomImage source={getImage('image_party_cap')} style={styles.BirthdayCap} />}
          </CustomView>

          {appliedCodeError
            ? (
              <CustomText
                style={styles.AppliedCodeErrorText}
              >{`Minimum deposit amount to use this code is Rs. ${minDepositForAppliedCode}`}</CustomText>
            )
            : (
              showLessAmountErrorMessage &&
            valueInNum > 0 &&
            valueInNum < minimumDeposit && (
                <CustomText
                  style={styles.AppliedCodeErrorText}
                >{`Please ensure that the amount entered is ₹${minimumDeposit} or above`}</CustomText>
              )
            )}

          {!showAicComponent && renderAmountValidations()}

          <CustomView style={[styles.AddDefaultMoneyContainer, isDepositBlocked && styles.PokerBreakOpacity]}>
            {(amountSuggestions || suggestedAddCashAmounts).map((item, index) => (
              <CustomTouchableOpacity
                key={index}
                onPress={() => {
                  if (isDepositBlocked) return
                  updateDepositAmount(String(item.amount || item))
                }}
                activeOpacity={isDepositBlocked ? 1 : 0.2}
                style={styles.AddDefaultMoneyView}
              >
                <CustomText style={styles.AddDefaultMoneyText}>
                  {'\u20B9'}
                  {convertNumberToCommasKLC(item.amount || item, false, true)}
                </CustomText>
              </CustomTouchableOpacity>
            ))}
          </CustomView>
          {showAicComponent && (
            <>
              <AicMembershipCard />
              {renderAmountValidations()}
            </>
          )}
          {isDepositBlocked &&
          <CustomView>{
            isAccountBlocked ?
              <AccountBlockedNudge/> :
              <PokerBreakNudge endTime={pokerBreakEndTime} timerEndHandler={(): void => { setRgStatus(false, '') } } screenId={'cashierAddCash'}/>
          }
          </CustomView>}
          {!paymentMode && (
            <CustomButton
              testID="cashier-add-cash-ftd-button"
              onPress={onAddCash}
              title={'DEPOSIT'}
              type="solid"
              style={styles.ProceedButton}
              titleStyle={styles.ProceedButtonText}
              disabled={!(isValidDepositAmount && !appliedCodeError)}
              disabledContainerStyle={styles.DisabledProceedButton}
              disabledTitleStyle={styles.DisabledProceedButtonText}
              isLoading={isDepositLoading}
            />
          )}
        </CustomView>
        <CustomText style={styles.DescriptiveText}>
          {`By clicking on ${paymentMode ? 'PAY' : 'DEPOSIT'} you agree that you are 18+ years of age,\nplay responsibly and abide to PokerBaazi’s `}
          <CustomText
            style={styles.DescriptiveRedText}
            onPress={() => navigation.navigate('BrowserView', { uri: config.TERMS_OF_USE, title: 'Terms of Use' })}
          >
            terms and conditions
          </CustomText>
        </CustomText>
      </CustomView>
    )
  }
)
