import { getImage } from '@assets'
import { formatNumber } from '@baazi-games/js-common-utils'

import {
  CustomButton,
  CustomImage,
  CustomScrollView,
  CustomShadowedView,
  CustomText,
  CustomTouchableOpacity,
  CustomView,
  LoadProgress,
  ScreenHeader
} from '@components'
import { MIN_PER_DAY_AMOUNT, PLAYER_CATEGORY, PLAYER_CATEGORY_MAP, RESPONSIBLE_GAMING_URL_CONSTANTS, SNACKBAR_STATUS } from '@constants'
import { useStores } from '@models'
import { useNavigation } from '@react-navigation/native'
import { useTheme } from '@theme'
import { openResponsibleGamingTermsAndConditions, TRACK_EVENTS, trackEventCleverTap } from '@utils'
import { observer } from 'mobx-react-lite'
import React, { useCallback, useEffect, useRef, useState } from 'react'
import { Keyboard, View } from 'react-native'
import { PaymentTextInput } from '../../../cashier-add-cash/components/payment-text-input'
import { CooldownModal } from '../../components/cooldown-modal'
import DepositCountModal from '../../components/deposit-count-modal/deposit-count-modal'
import DepositLimitConfirmModal from '../../components/deposit-limit-confirm-modal/deposit-limit-confirm-modal'
import KycLimitTile from '../../components/kyc-limit-tile/kyc-limit-tile'
import LimitApprovalModal from '../../components/limit-approval-modal/limit-approval-modal.tsx'
import LimitBreakup from '../../components/limit-breakup/limit-breakup'
import LimitSlider from '../../components/limit-slider/limit-slider'
import RgInfoModal from '../../components/rg-info-modal/rg-info-modal'
import RgTimer from '../../components/rg-timer/rg-timer'

import { makeStyles } from './deposit-limits.styles.ts'

export interface IDepositLimits {
  route?: {
    params: {
      goBackRoute?: string
    }
  }
}

interface ISliderRef {
  setValue: (value: number) => void
}
export const DepositLimits: React.FunctionComponent<IDepositLimits> = observer(() => {
  const { colors } = useTheme()
  const styles = makeStyles(colors)

  const navigation = useNavigation()
  const store = useStores()
  const { isKycDone } = store.UserStore
  const { DepositLimitStore } = store.ResponsibleGamingStore
  const {
    limitPerDay,
    limitPerWeek,
    limitPerMonth,
    playerCategory,
    isLimitSetByAdmin,
    maxDailyLimit,
    isUserInCooldown,
    cooldownDate,
    isDeclarationRequestPending,
    updateCooldownDate,
    inputAmount,
    updateInputAmount
  } = DepositLimitStore

  const amountPerDay = Number(limitPerDay?.depositLimitAmount) || 0
  const { rgConfig } = store.AppStaticConfigStore
  let dailyLimitMaxValue = amountPerDay
  if (isKycDone && Object.keys(PLAYER_CATEGORY_MAP).includes(playerCategory)) {
    const userLimitConfig = rgConfig[PLAYER_CATEGORY_MAP[playerCategory]]
    dailyLimitMaxValue = userLimitConfig?.depositLimitMax
  }

  const sliderRef = useRef<ISliderRef>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [isInfoModalVisible, setIsInfoModalVisible] = useState(false)
  const [isPerTxnModalVisible, setIsPerTxnModalVisible] = useState(false)
  const [isCooldownModalVisible, setIsCooldownModalVisible] = useState(false)
  const [isApproveLimitVisible, setIsApproveLimitVisible] = useState(false)

  const [showConfirmModal, setShowConfirmModal] = useState(false)

  const inputRef = useRef(null)

  const isAmountChangedValid = inputAmount !== amountPerDay && inputAmount >= MIN_PER_DAY_AMOUNT
  const getIsDeclarationRequired = (): boolean => {
    let showDeclarationForm = false
    const isIncreasingMode = amountPerDay < inputAmount
    if (isIncreasingMode && playerCategory && Object.keys(PLAYER_CATEGORY_MAP).includes(playerCategory)) {
      const userCatName = PLAYER_CATEGORY_MAP[playerCategory]
      const configMaxLimit = rgConfig[userCatName]?.perDayAutoApproveMax
      const maxAutoApproveLimit = isLimitSetByAdmin && !!maxDailyLimit ? Math.min(configMaxLimit, maxDailyLimit) : configMaxLimit
      const isAboveAutoApproveLimit = inputAmount > maxAutoApproveLimit
      if (isAmountChangedValid && isAboveAutoApproveLimit) {
        showDeclarationForm = true
      }
    }
    return showDeclarationForm
  }
  const isDeclarationRequired: boolean = getIsDeclarationRequired()

  const onClickSubmit = (): void => {
    if (isDeclarationRequired) {
      trackEventCleverTap(TRACK_EVENTS.RG_DEPOSIT_LIMIT_DECLARATION_SUBMITED, store.AuthStore, {
        value: inputAmount,
        prev_value: limitPerDay.depositLimitAmount
      })
      navigation.navigate('DeclarationForm')
    } else {
      trackEventCleverTap(TRACK_EVENTS.RG_DEPOSIT_LIMIT_PROCEED_CLICKED, store.AuthStore, {
        value: inputAmount,
        prev_value: limitPerDay.depositLimitAmount
      })
      setShowConfirmModal(true)
    }
  }

  const updateDepositAmount = (text: string): void => {
    const transformedString = text.split(',').join('')
    const strToNum = parseInt(transformedString)
    const num = isNaN(strToNum) ? 0 : strToNum
    if (isUserInCooldown && num > amountPerDay) {
      store.ToasterStore.showSnackbar({
        status: SNACKBAR_STATUS.ERROR,
        error: 'responsibleGaming.increaseLimitOnCooldown'
      })
      return
    }
    if (num <= dailyLimitMaxValue) {
      if (num > 0) {
        updateInputAmount(num)
      } else {
        updateInputAmount(0)
      }
      sliderRef.current && sliderRef.current.setValue(num)
    }
  }

  const handleSlider = useCallback(
    (value) => {
      const isMinAndMaxSame = MIN_PER_DAY_AMOUNT === dailyLimitMaxValue
      if (isMinAndMaxSame) return
      const calculatedValue = isKycDone ? Math.round(value / 1000) * 1000 : value

      if (isUserInCooldown && calculatedValue > amountPerDay) {
        store.ToasterStore.showSnackbar({
          status: SNACKBAR_STATUS.ERROR,
          error: 'responsibleGaming.increaseLimitOnCooldown'
        })
        updateInputAmount(amountPerDay)
        sliderRef.current && sliderRef.current.setValue(amountPerDay)
        return
      }
      if (calculatedValue > 0) {
        updateInputAmount(calculatedValue)
      } else {
        updateInputAmount(MIN_PER_DAY_AMOUNT)
      }
    },
    [dailyLimitMaxValue, isKycDone, amountPerDay, isUserInCooldown]
  )

  const onClickReset = (): void => {
    updateInputAmount(amountPerDay)
    sliderRef.current && sliderRef.current.setValue(amountPerDay)
  }

  const handleTimerEnd = (): void => updateCooldownDate('')
  const onClickCooldownInfo = (): void => (isDeclarationRequestPending ? setIsApproveLimitVisible(true) : setIsCooldownModalVisible(true))

  const openRgInfoModal = (): void => {
    trackEventCleverTap(TRACK_EVENTS.RG_HEADER_INFO_ICON_CLICKED, store.AuthStore, { source: 'rg-deposit-limits' })
    setIsInfoModalVisible(true)
  }

  const navigateToKyc = (): void => {
    trackEventCleverTap(TRACK_EVENTS.RG_KYC_COMPLETE_CLICKED, store.AuthStore, { source: 'rg-deposit-limits' })
    navigation.navigate('DrawerKycWrapper')
  }

  useEffect(() => {
    if (amountPerDay && sliderRef.current) {
      sliderRef.current.setValue(amountPerDay)
    }
  }, [amountPerDay, isLoading])

  useEffect(() => {
    (async (): Promise<void> => {
      setIsLoading(true)
      await DepositLimitStore.getDepositLimitData()
      store.UserStore.getCashierRelatedData()
      setIsLoading(false)
    })()
  }, [])

  const inputAmountMaxLength = formatNumber(dailyLimitMaxValue).length

  const openTermsAndConditions = (): void => {
    trackEventCleverTap(TRACK_EVENTS.RG_TERMS_CONDITION_CLICKED, store.AuthStore, { source: 'rg-deposit-limits' })
    openResponsibleGamingTermsAndConditions(RESPONSIBLE_GAMING_URL_CONSTANTS.depositLimit, navigation)
  }

  const onEditIconPress = (): void => {
    inputRef.current?.focus()
  }

  return (
    <View style={styles.Flex}>
      <ScreenHeader
        title={'Deposit Limits'}
        rightComponent={
          <CustomTouchableOpacity onPress={openRgInfoModal}>
            <CustomImage style={styles.HeaderIcon} source={getImage('rg_info_icon')} />
          </CustomTouchableOpacity>
        }
      />
      {isLoading ? (
        <LoadProgress visible />
      ) : (
        <>
          <CustomScrollView>
            <CustomShadowedView style={styles.CommonCardView}>
              <CustomText style={styles.CardTitle}>Set Daily Deposit Limits</CustomText>
              <CustomView style={styles.LimitPerDayView}>
                <CustomText style={styles.LimitPerDay}>{`${limitPerDay?.numberOfTransactions} per Day`}</CustomText>
                <CustomTouchableOpacity
                  onPress={() => {
                    trackEventCleverTap(TRACK_EVENTS.RG_DAILY_DEPOSIT_LIMIT_INFO_CLICKED, store.AuthStore)
                    setIsPerTxnModalVisible(true)
                  }}
                  hitSlop={{ top: 10, left: 10, bottom: 10, right: 10 }}
                >
                  <CustomImage style={styles.DayLimitInfoIcon} source={getImage('rg_info_icon')} tintColor={colors.palette.grey646} />
                </CustomTouchableOpacity>
              </CustomView>
              <CustomTouchableOpacity style={styles.InputContainer} onPress={onEditIconPress}>
                <PaymentTextInput
                  inputRef={inputRef}
                  onChangeText={updateDepositAmount}
                  maxLength={inputAmountMaxLength}
                  onSubmitEditing={() => {
                    Keyboard.dismiss()
                  }}
                  value={inputAmount ? formatNumber(inputAmount) : ''}
                  containerStyle={styles.WithdrawInput}
                  style={styles.InputStyle}
                  isUnderline={false}
                  placeholderTextColor={colors.palette.grey909}
                  isAnimationRequired={false}
                  keyboardType="number-pad"
                  leftIcon={
                    <CustomView style={styles.InputIconView}>
                      <CustomText style={styles.InputRupeeIconStyle}>{'₹'}</CustomText>
                    </CustomView>
                  }
                  rightIcon={
                    <CustomView style={styles.InputIconView}>
                      <CustomImage style={styles.EditIcon} source={getImage('rg_edit_icon')} />
                    </CustomView>
                  }
                  contextMenuHidden={true}
                  returnKeyType={'done'}
                  onFocus={() =>
                    trackEventCleverTap(TRACK_EVENTS.RG_DEPOSIT_LIMIT_EDIT_CLICKED, store.AuthStore, {
                      value: inputAmount,
                      medium: 'Pencil'
                    })
                  }
                />
              </CustomTouchableOpacity>
              <CustomText style={styles.CurrentLimit}>Your Current Limit</CustomText>

              <LimitSlider handleSlider={handleSlider} ref={sliderRef} maxValue={dailyLimitMaxValue} />
              {!isKycDone && <KycLimitTile navigateToKyc={navigateToKyc} />}
              {(isUserInCooldown || isDeclarationRequestPending) && (
                <>
                  <CustomView style={styles.DisabledViewHeight} />
                  <CustomView style={[styles.DisabledView, isUserInCooldown && styles.CooldownDisabledView]}>
                    <CustomView style={styles.CooldownRow}>
                      <CustomText style={styles.CooldownText}>
                        {isDeclarationRequestPending ? 'Wait for new approval limit' : 'Cooldown Period'}
                      </CustomText>
                      <CustomTouchableOpacity onPress={onClickCooldownInfo}>
                        <CustomImage style={styles.CooldownIcon} source={getImage('rg_info_icon')} tintColor={colors.palette.grey646} />
                      </CustomTouchableOpacity>
                      <CustomView style={styles.TimerView}>
                        <RgTimer cooldownDate={cooldownDate} timerEndHandler={handleTimerEnd} screenId="DepositLimit" />
                      </CustomView>
                    </CustomView>
                  </CustomView>
                </>
              )}
            </CustomShadowedView>

            <CustomShadowedView style={[styles.CommonCardView, styles.PaddingZero]}>
              <LimitBreakup
                perDayLimit={inputAmount}
                limitPerDay={limitPerDay || {}}
                limitPerWeek={limitPerWeek}
                limitPerMonth={limitPerMonth}
                isKycDone={isKycDone}
                preKycLimitMax={rgConfig[PLAYER_CATEGORY_MAP[PLAYER_CATEGORY.preKyc]]?.depositLimitMax}
              />
            </CustomShadowedView>

            <CustomView style={styles.InfoRow}>
              <CustomImage style={styles.DayLimitInfoIcon} source={getImage('rg_info_icon')} tintColor={colors.palette.grey646} />
              <CustomText style={[styles.LimitText, styles.InfoRowText]}>
                Weekly and Monthly Limits are set automatically according to your Daily Limits
              </CustomText>
            </CustomView>
          </CustomScrollView>
          <CustomView style={[styles.BottomAction, isDeclarationRequired && styles.cardWithBorderRadius]}>
            {isDeclarationRequired && (
              <CustomView style={styles.DeclarationView}>
                <CustomImage style={styles.DeclarationIcon} source={getImage('edit_hand_icon')} />
                <CustomText style={styles.DeclarationText}>Fill Declaration to increase your Deposit limit</CustomText>
              </CustomView>
            )}
            <CustomView style={styles.ActionRow}>
              <CustomButton
                title="Reset"
                type="solid"
                disabled={!isAmountChangedValid}
                style={[styles.ButtonStyle, styles.ResetStyle]}
                titleStyle={styles.ResetTextStyle}
                loaderColor={colors.palette.white}
                disabledContainerStyle={styles.DisabledResetButtonStyle}
                disabledTitleStyle={styles.DisabledResetButtonTextStyle}
                onPress={onClickReset}
              />

              <CustomButton
                title={isDeclarationRequired ? 'Fill Declaration' : 'Proceed'}
                type="solid"
                disabled={!isAmountChangedValid}
                style={[styles.ButtonStyle, styles.ProceedStyle]}
                titleStyle={styles.ProceedTextStyle}
                disabledContainerStyle={styles.DisabledButtonStyle}
                disabledTitleStyle={styles.DisabledButtonTextStyle}
                loaderColor={colors.palette.white}
                onPress={onClickSubmit}
              />
            </CustomView>

            <CustomText style={styles.AcknowledgeText}>
              I acknowledge that I am 18 years of age or older and agree to adhere to
              <CustomText style={[styles.AcknowledgeText, styles.TermText]} onPress={openTermsAndConditions} suppressHighlighting={true}>
                {' PokerBaazi\'s terms and conditions'}
              </CustomText>{' '}
              for responsible gaming
            </CustomText>
          </CustomView>
          <RgInfoModal
            headerImage={getImage('deposit_limit_info_icon')}
            title="Deposit Limits"
            subTitle="This is the total sum that you can deposit daily in your wallet."
            isVisible={isInfoModalVisible}
            onModalHide={() => setIsInfoModalVisible(false)}
          />
          <DepositCountModal
            isVisible={isPerTxnModalVisible}
            onModalHide={() => setIsPerTxnModalVisible(false)}
            dalyTxnNumber={limitPerDay?.numberOfTransactions}
          />
          <CooldownModal
            isVisible={isCooldownModalVisible}
            onModalHide={() => setIsCooldownModalVisible(false)}
            cooldownDate={cooldownDate}
            timerEndHandler={handleTimerEnd}
          />
          <LimitApprovalModal isVisible={isApproveLimitVisible} onModalHide={() => setIsApproveLimitVisible(false)} />
          <DepositLimitConfirmModal showConfirmModal={showConfirmModal} setShowConfirmModal={setShowConfirmModal} isLimitAutoApproved />
        </>
      )}
    </View>
  )
})
