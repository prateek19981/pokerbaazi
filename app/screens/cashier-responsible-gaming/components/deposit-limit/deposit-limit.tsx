import React, { useCallback, useEffect, useState } from 'react'
import { Platform, View } from 'react-native'
import { useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'

import { CardView, CustomKeyboardAvoidingView, CustomText, CustomTouchableOpacity, Icon, LoadProgress } from '@components'
import { cooldownDaysCalculator, Device, openResponsibleGamingTermsAndConditions, ScrollView, TRACK_EVENTS, trackEventCleverTap } from '@utils'
import { translate } from '@translate'
import { useStores } from '@models'
import { useTheme } from '@theme'
import {
  DEPOSIT_LIMIT_DEFAULT_EDIT_STATE,
  DEPOSIT_LIMIT_ERROR_MODES,
  DEPOSIT_LIMIT_ERRORS,
  DEPOSIT_LIMIT_FIELD_ERRORS,
  DEPOSIT_LIMIT_KEYS,
  DEPOSIT_LIMIT_TYPES,
  DIALOG_STATE,
  PLAYER_CATEGORY,
  RESPONSIBLE_GAMING_URL_CONSTANTS,
} from '@constants'

import { PopUpForDepositLimitChanges } from '../deposit-limit-changes-pop-up/deposit-limit-changes-pop-up'
import { ListItem } from '../list-item'

import { makeStyles } from './deposit-limit.styles'

export const DepositLimit = observer(() => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const navigation = useNavigation()
  const [isLoading, setIsLoading] = useState(true)

  const store = useStores()
  const {
    editStore,
    isPostDepositLimitDataLoading,
    isUserInCooldown,
    errors,
    isDecreaseLimitMode,
    daysForCooldown,
    updatedDate,
    originalStore,
    depositLevel,
    isEditable,
    isLimitSetByAdmin,
    maxDailyLimit
  } = store.ResponsibleGamingStore.DepositLimitStore
  const { isKycDone } = store.UserStore
  const { responsibleGamingConfig } = store.AppStaticConfigStore

  const fomData = editStore
  const textUpdater = useCallback((key: string, type: string) => (text: string) => {
    store.ResponsibleGamingStore.DepositLimitStore.handleValueChange(type, key, text)
  }, [])

  const getFieldError = (key: string, errorType: string) => {
    if (errors[key][errorType]) {
      const mode = isDecreaseLimitMode ? DEPOSIT_LIMIT_ERROR_MODES.DECREASE_MODE : DEPOSIT_LIMIT_ERROR_MODES.INCREASE_MODE
      return DEPOSIT_LIMIT_FIELD_ERRORS[key][errorType][mode]
    }
    return ''
  }

  const depositLimitFields = [
    {
      key: 'transactionLimit',
      title: 'Limit/Transaction',
      fields: [
        {
          header: 'Transaction amount',
          description: 'Cannot be greater than limit per day/week/month',
          value: fomData[DEPOSIT_LIMIT_TYPES.LIMIT_PER_TRANSACTION][DEPOSIT_LIMIT_KEYS.DEPOSIT_LIMIT_AMOUNT],
          amount: true,
          onChangeText: textUpdater(DEPOSIT_LIMIT_KEYS.DEPOSIT_LIMIT_AMOUNT, DEPOSIT_LIMIT_TYPES.LIMIT_PER_TRANSACTION),
          editable: isEditable.transactionsLimits,
          errorText: getFieldError(DEPOSIT_LIMIT_KEYS.DEPOSIT_LIMIT_AMOUNT, DEPOSIT_LIMIT_ERRORS.LIMIT_PER_TRANSACTION)
        }
      ]
    },
    {
      key: 'dayLimit',
      title: 'Limit/Day',
      fields: [
        {
          key: 'transactionCountDayLimit',
          header: 'Transaction count',
          description: 'Cannot be greater than limit per week',
          value: fomData[DEPOSIT_LIMIT_TYPES.LIMIT_PER_DAY][DEPOSIT_LIMIT_KEYS.NUMBER_OF_TRANSACTION],
          onChangeText: textUpdater(DEPOSIT_LIMIT_KEYS.NUMBER_OF_TRANSACTION, DEPOSIT_LIMIT_TYPES.LIMIT_PER_DAY),
          editable: isEditable.countLimits,
          errorText: getFieldError(DEPOSIT_LIMIT_KEYS.NUMBER_OF_TRANSACTION, DEPOSIT_LIMIT_ERRORS.DAY_LOWER_THAN_PER_TRANSACTION)
        },
        {
          key: 'transactionAmountDayLimit',
          header: 'Transaction amount',
          description: 'Cannot be greater than limit per week',
          amount: true,
          value: fomData[DEPOSIT_LIMIT_TYPES.LIMIT_PER_DAY][DEPOSIT_LIMIT_KEYS.DEPOSIT_LIMIT_AMOUNT],
          onChangeText: textUpdater(DEPOSIT_LIMIT_KEYS.DEPOSIT_LIMIT_AMOUNT, DEPOSIT_LIMIT_TYPES.LIMIT_PER_DAY),
          editable: isEditable.transactionsLimits && (!isUserInCooldown || isDecreaseLimitMode),
          errorText: getFieldError(DEPOSIT_LIMIT_KEYS.DEPOSIT_LIMIT_AMOUNT, DEPOSIT_LIMIT_ERRORS.DAY_LOWER_THAN_PER_TRANSACTION)
        }
      ]
    },
    {
      key: 'weekLimit',
      title: 'Limit/Week',
      fields: [
        {
          key: 'transactionCountWeekLimit',
          header: 'Transaction count',
          description: 'Cannot be greater than limit per month',
          value: fomData[DEPOSIT_LIMIT_TYPES.LIMIT_PER_WEEK][DEPOSIT_LIMIT_KEYS.NUMBER_OF_TRANSACTION],
          onChangeText: textUpdater(DEPOSIT_LIMIT_KEYS.NUMBER_OF_TRANSACTION, DEPOSIT_LIMIT_TYPES.LIMIT_PER_WEEK),
          editable: isEditable.countLimits,
          errorText: getFieldError(DEPOSIT_LIMIT_KEYS.NUMBER_OF_TRANSACTION, DEPOSIT_LIMIT_ERRORS.WEEK_LOWER_THAN_PER_DAY)
        },
        {
          key: 'transactionAmountWeekLimit',
          header: 'Transaction amount',
          description: 'Cannot be greater than limit per month',
          value: fomData[DEPOSIT_LIMIT_TYPES.LIMIT_PER_WEEK][DEPOSIT_LIMIT_KEYS.DEPOSIT_LIMIT_AMOUNT],
          amount: true,
          onChangeText: textUpdater(DEPOSIT_LIMIT_KEYS.DEPOSIT_LIMIT_AMOUNT, DEPOSIT_LIMIT_TYPES.LIMIT_PER_WEEK),
          editable: isEditable.transactionsLimits && (!isUserInCooldown || isDecreaseLimitMode),
          errorText: getFieldError(DEPOSIT_LIMIT_KEYS.DEPOSIT_LIMIT_AMOUNT, DEPOSIT_LIMIT_ERRORS.WEEK_LOWER_THAN_PER_DAY)
        }
      ]
    },
    {
      key: 'monthLimit',
      title: 'Limit/Month',
      fields: [
        {
          key: 'transactionCountMonthLimit',
          header: 'Transaction count',
          description: 'Cannot be less than limit per week/day/transaction',
          value: fomData[DEPOSIT_LIMIT_TYPES.LIMIT_PER_MONTH][DEPOSIT_LIMIT_KEYS.NUMBER_OF_TRANSACTION],
          onChangeText: textUpdater(DEPOSIT_LIMIT_KEYS.NUMBER_OF_TRANSACTION, DEPOSIT_LIMIT_TYPES.LIMIT_PER_MONTH),
          editable: isEditable.countLimits,
          errorText: getFieldError(DEPOSIT_LIMIT_KEYS.NUMBER_OF_TRANSACTION, DEPOSIT_LIMIT_ERRORS.MONTH_LOWER_THAN_WEEK)
        },
        {
          key: 'transactionAmountMonthLimit',
          header: 'Transaction amount',
          description: 'Cannot be less than limit per week/day/transaction',
          value: fomData[DEPOSIT_LIMIT_TYPES.LIMIT_PER_MONTH][DEPOSIT_LIMIT_KEYS.DEPOSIT_LIMIT_AMOUNT],
          amount: true,
          onChangeText: textUpdater(DEPOSIT_LIMIT_KEYS.DEPOSIT_LIMIT_AMOUNT, DEPOSIT_LIMIT_TYPES.LIMIT_PER_MONTH),
          editable: isEditable.transactionsLimits && (!isUserInCooldown || isDecreaseLimitMode),
          errorText: getFieldError(DEPOSIT_LIMIT_KEYS.DEPOSIT_LIMIT_AMOUNT, DEPOSIT_LIMIT_ERRORS.MONTH_LOWER_THAN_WEEK)
        }
      ]
    }
  ]

  const showIncreaseLimitConfirmPopup = () => {
    store.ToasterStore.showDialogWithView({
      status: DIALOG_STATE.REQUESTED,
      header: 'responsibleGaming.confirmLimitChangesHeader',
      buttons: [
        {
          actionText: 'CANCEL',
          style: { button: styles.CancelButton, text: styles.CancelText },
        },
        {
          actionText: 'AGREE',
          action: async () => {
            const isSuccess = store.ResponsibleGamingStore.DepositLimitStore.postDepositLimitData()
            if (isSuccess) {
              store.ResponsibleGamingStore.DepositLimitStore.setEditable(DEPOSIT_LIMIT_DEFAULT_EDIT_STATE)
            }
          },
        },
      ],
      renderCustomView: () => <PopUpForDepositLimitChanges/>,
    })
  }

  const showIncreaseLimitSuretyPopup = () => {
    store.ToasterStore.showDialog({
      status: DIALOG_STATE.REQUESTED,
      header: 'responsibleGaming.suretyLimitChangesHeader',
      message: 'responsibleGaming.suretyLimitChangesMessage',
      note: null,
      buttons: [
        {
          actionText: 'OKAY',
          action: () => showIncreaseLimitConfirmPopup(),
        },
      ],
    })
  }

  const isSubmitEnabled = () => {
    let hasError = false
    let hasChanges = false

    Object.values(DEPOSIT_LIMIT_KEYS).forEach(key => {
      Object.values(DEPOSIT_LIMIT_TYPES).forEach(type => {
        hasChanges = hasChanges || editStore[type][key] !== originalStore[type][key]
      })
      Object.values(DEPOSIT_LIMIT_ERRORS).forEach(error => {
        hasError = hasError || errors[key][error]
      })
    })

    return !hasError && hasChanges
  }

  const saveUpdatedLimit = () => {
    if (isSubmitEnabled()) {
      let showDeclarationForm = false
      if (!isDecreaseLimitMode) {
        if (depositLevel === PLAYER_CATEGORY.A) {
          if (
            (editStore.limitPerDay.depositLimitAmount !== originalStore.limitPerDay.depositLimitAmount &&
              editStore.limitPerDay.depositLimitAmount >
                ((isLimitSetByAdmin && !!maxDailyLimit)
                  ? Math.min(responsibleGamingConfig.catA.maxLimitPerDay, maxDailyLimit)
                  : responsibleGamingConfig.catA.maxLimitPerDay)) ||
            (editStore.limitPerMonth.depositLimitAmount !== originalStore.limitPerMonth.depositLimitAmount &&
              editStore.limitPerMonth.depositLimitAmount >
                ((isLimitSetByAdmin && !!maxDailyLimit)
                  ? Math.min(responsibleGamingConfig.catA.maxLimitPerMonth, maxDailyLimit * 30)
                  : responsibleGamingConfig.catA.maxLimitPerMonth)) ||
            (editStore.limitPerWeek.depositLimitAmount !== originalStore.limitPerWeek.depositLimitAmount &&
              editStore.limitPerWeek.depositLimitAmount >
                ((isLimitSetByAdmin && !!maxDailyLimit)
                  ? Math.min(responsibleGamingConfig.catA.maxLimitPerWeek, maxDailyLimit * 7)
                  : responsibleGamingConfig.catA.maxLimitPerWeek))
          ) {
            showDeclarationForm = true
          }
        } else if (depositLevel === PLAYER_CATEGORY.B) {
          if (
            (editStore.limitPerDay.depositLimitAmount !== originalStore.limitPerDay.depositLimitAmount &&
              editStore.limitPerDay.depositLimitAmount >
                ((isLimitSetByAdmin && !!maxDailyLimit)
                  ? Math.min(responsibleGamingConfig.catB.maxLimitPerDayV3, maxDailyLimit)
                  : responsibleGamingConfig.catB.maxLimitPerDayV3)) ||
            (editStore.limitPerMonth.depositLimitAmount !== originalStore.limitPerMonth.depositLimitAmount &&
              editStore.limitPerMonth.depositLimitAmount >
                ((isLimitSetByAdmin && !!maxDailyLimit)
                  ? Math.min(responsibleGamingConfig.catB.maxLimitPerMonthV3, maxDailyLimit * 30)
                  : responsibleGamingConfig.catB.maxLimitPerMonthV3)) ||
            (editStore.limitPerWeek.depositLimitAmount !== originalStore.limitPerWeek.depositLimitAmount &&
              editStore.limitPerWeek.depositLimitAmount >
                ((isLimitSetByAdmin && !!maxDailyLimit)
                  ? Math.min(responsibleGamingConfig.catB.maxLimitPerWeekV3, maxDailyLimit * 7)
                  : responsibleGamingConfig.catB.maxLimitPerWeekV3))
          ) {
            showDeclarationForm = true
          }
        } else if (depositLevel === PLAYER_CATEGORY.C) {
          if (
            (editStore.limitPerDay.depositLimitAmount !== originalStore.limitPerDay.depositLimitAmount &&
              editStore.limitPerDay.depositLimitAmount >
                ((isLimitSetByAdmin && !!maxDailyLimit)
                  ? Math.min(responsibleGamingConfig.catC.maxLimitPerDay, maxDailyLimit)
                  : responsibleGamingConfig.catC.maxLimitPerDay)) ||
            (editStore.limitPerMonth.depositLimitAmount !== originalStore.limitPerMonth.depositLimitAmount &&
              editStore.limitPerMonth.depositLimitAmount >
                ((isLimitSetByAdmin && !!maxDailyLimit)
                  ? Math.min(responsibleGamingConfig.catC.maxLimitPerMonth, maxDailyLimit * 30)
                  : responsibleGamingConfig.catC.maxLimitPerMonth)) ||
            (editStore.limitPerWeek.depositLimitAmount !== originalStore.limitPerWeek.depositLimitAmount &&
              editStore.limitPerWeek.depositLimitAmount >
                ((isLimitSetByAdmin && !!maxDailyLimit)
                  ? Math.min(responsibleGamingConfig.catC.maxLimitPerWeek, maxDailyLimit * 7)
                  : responsibleGamingConfig.catC.maxLimitPerWeek))
          ) {
            showDeclarationForm = true
          }
        }
      }
      showDeclarationForm
        ? navigation.navigate('DeclarationForm', { depositLimitFields: JSON.parse(JSON.stringify(depositLimitFields)) })
        : showIncreaseLimitSuretyPopup()
    }
  }

  const setCooldownEditableForm = () => {
    store.ResponsibleGamingStore.DepositLimitStore.updateDecreaseLimitMode(false)
    store.ResponsibleGamingStore.DepositLimitStore.setEditable({ countLimits: true, transactionsLimits: true })
  }

  const openIncreasedModal = () => {
    if (isUserInCooldown) {
      const coolDownDays = daysForCooldown - cooldownDaysCalculator(updatedDate)

      store.ToasterStore.showDialog({
        status: DIALOG_STATE.FAILURE,
        header: 'accountApi.coolDownPeriodHeader',
        message: 'accountApi.coolDownPeriodDepositLimitMessage',
        dynamicValues: { message: { 'COOLDOWN_TIME': `${coolDownDays} day${coolDownDays > 1 ? 's' : ''}` } },
        buttons: [
          {
            actionText: 'PROCEED',
            action: setCooldownEditableForm,
          },
          {
            actionText: 'CANCEL',
            style: { button: styles.DialogCancelButton, text: styles.DialogCancelText },
          },
        ]
      })
    } else {
      store.ResponsibleGamingStore.DepositLimitStore.updateDecreaseLimitMode(false)
      store.ResponsibleGamingStore.DepositLimitStore.setEditable({ countLimits: true, transactionsLimits: true })
    }
  }

  const onNavigation = () => {
    trackEventCleverTap(TRACK_EVENTS.KYC_POPUP_CLICK, store.AuthStore,
      {
        clicked_item_text: 'PROCEED'
      }
    )
    navigation.navigate('DrawerKycWrapper')
  }

  const showKycPendingModal = (increaseMode: boolean) => {
    store.ToasterStore.showDialog({
      status: DIALOG_STATE.FAILURE,
      header: 'accountApi.kycPendingHeader',
      message: increaseMode ? 'accountApi.kycPendingIncreaseDepositLimitMessage' : 'accountApi.kycPendingDecreaseDepositLimitMessage',
      note: null,
      buttons: [
        {
          actionText: 'PROCEED',
          action: onNavigation
        },
        {
          actionText: 'CANCEL',
          action: () => {
            trackEventCleverTap(TRACK_EVENTS.KYC_POPUP_CLICK, store.AuthStore, {
              clicked_item_text: 'CANCEL'
            })
          },
          style: { button: styles.DialogCancelButton, text: styles.DialogCancelText }
        }
      ]
    })
  }

  const onDecreaseLimit = () => {
    store.ResponsibleGamingStore.DepositLimitStore.resetEditStore()
    if (isKycDone) {
      store.ResponsibleGamingStore.DepositLimitStore.setEditable({ countLimits: true, transactionsLimits: true })
      store.ResponsibleGamingStore.DepositLimitStore.updateDecreaseLimitMode(true)
    } else {
      showKycPendingModal(false)
    }
  }

  const onIncreaseLimit = () => {
    store.ResponsibleGamingStore.DepositLimitStore.resetEditStore()
    if (isKycDone) {
      openIncreasedModal()
    } else {
      showKycPendingModal(true)
    }
  }

  useEffect(() => {
    (async () => {
      setIsLoading(true)
      await store.ResponsibleGamingStore.DepositLimitStore.getDepositLimitData()
      store.UserStore.getCashierRelatedData()
      setIsLoading(false)
      return () => {
        store.ResponsibleGamingStore.DepositLimitStore.setEditable(DEPOSIT_LIMIT_DEFAULT_EDIT_STATE)
        store.ResponsibleGamingStore.DepositLimitStore.clearErrors()
      }
    })()
  }, [])

  return (
    <View style={styles.ScreenContainer}>
      {
        isLoading ? (
          <LoadProgress visible={true}/>
        ) : (
          <>
            <CustomKeyboardAvoidingView
              behavior={'padding'}
              style={styles.KeyboardAvoidingView}
              enabled={!(Device.isAndroid && [28, 29].includes(Number(Platform.Version))) }
              keyboardVerticalOffset={150}
            >
              <ScrollView style={styles.ScrollView}>
                <View style={styles.UpperInnerContainer}>
                  <CustomTouchableOpacity onPress={onIncreaseLimit} style={[styles.LimitButton, styles.IncreaseLimit, !isKycDone && styles.GreyedOutBox]}>
                    <Icon name={'arrow-up'} color={colors.palette.green22} />
                    <CustomText style={[styles.LimitText, styles.IncreaseLimitText]}> Increase My Limit</CustomText>
                  </CustomTouchableOpacity>
                  <CustomTouchableOpacity style={[styles.LimitButton, styles.DecreaseLimit]} onPress={onDecreaseLimit}>
                    <Icon name={'arrow-up'} style={styles.Rotate180} color={colors.palette.redD5} />
                    <CustomText style={[styles.LimitText, styles.DecreaseLimitText]}>Decrease My Limit</CustomText>
                  </CustomTouchableOpacity>
                </View>
                {
                  depositLimitFields.map((item) => <ListItem {...item} />)
                }
              </ScrollView>

            </CustomKeyboardAvoidingView>
            {
              (isEditable.countLimits || isEditable.transactionsLimits) && (
                <CardView style={styles.FooterContainer}>
                  <CustomTouchableOpacity disabled={!isSubmitEnabled()} onPress={saveUpdatedLimit} style={[styles.ButtonContainer, !isSubmitEnabled() && styles.DisableButton]}>
                    <CustomText style={styles.ButtonText}>SUBMIT</CustomText>
                  </CustomTouchableOpacity>
                  <CustomText style={styles.FooterText}>
                    {isDecreaseLimitMode ? translate('responsibleGaming.depositLimitDecreaseMessage') : translate('responsibleGaming.depositLimitIncreaseMessage') }
                    <CustomText style={styles.TermsText} onPress={() => openResponsibleGamingTermsAndConditions(RESPONSIBLE_GAMING_URL_CONSTANTS.depositLimit)} suppressHighlighting={true}>{translate('responsibleGaming.termsAndConditions')}</CustomText>
                  </CustomText>
                </CardView>
              )
            }
            {isPostDepositLimitDataLoading ? <LoadProgress visible={true} absoluteCenter={true}/> : null}
          </>
        )
      }
    </View>
  )
})
