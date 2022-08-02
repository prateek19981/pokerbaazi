import React, { memo, useCallback, useEffect } from 'react'
import { Keyboard, KeyboardAvoidingView, Platform, Text, View } from 'react-native'
import { useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'

import { BetterInput, CardView, CustomTouchableOpacity, LoadProgress } from '@components'
import { convertNumberToCommasKLC, cooldownDaysCalculator, ScrollView, trackCustomEventFirebase, TRACK_EVENTS, Device } from '@utils'
import { useStores } from '@models'
import { Icon, useTheme } from '@theme'
import {
  DEPOSIT_LIMIT_DEFAULT_EDIT_STATE,
  DEPOSIT_LIMIT_ERROR_MODES,
  DEPOSIT_LIMIT_ERRORS,
  DEPOSIT_LIMIT_FIELD_ERRORS,
  DEPOSIT_LIMIT_KEYS,
  DEPOSIT_LIMIT_TYPES,
  DIALOG_STATE,
  PLAYER_CATEGORY,
} from '@constants'

import { makeStyles } from './deposit-limit.styles'

const screenId = 'ResponsibleGaming.DepositLimit'

export interface DepositLimitProps {}

const ResponsibleGamingInput = (props) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const { editText, value, onChangeText, maxLength, amount } = props
  if (editText) {
    return (
      <BetterInput
        style={styles.InputContainerText}
        containerStyle={styles.InputContainerStyle}
        descriptiveText={''}
        maxLength={maxLength}
        returnKeyType={'done'}
        keyboardType={'numeric'}
        value={value}
        onChangeText={text => {
          if (/^\d*$/.test(text)) { onChangeText(text) }
        }}
        onSubmitEditing={Keyboard.dismiss}
      />
    )
  } else {
    return (
      <Text style={styles.InputContainerText}>{amount ? convertNumberToCommasKLC(value, false, true) : value}</Text>
    )
  }
}

interface ListItemProps {
  title: any,
  fields: any
}

const ListItem = memo((props: ListItemProps) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const { title = '', fields = [] } = props || {}
  return (
    <View style={styles.CardWrapper}>
      <Text style={styles.CardHeaderText}>{title}</Text>
      <CardView style={styles.CardInner}>
        {fields.map(({ header = '', description = '', value, amount, onChangeText = () => {}, editable, errorText = '' }, index) => {
          return (
            <View key={index} style={[styles.ItemContainer, index !== 0 && styles.FieldBetweenMargin]}>
              <View key={`${index}`} style={styles.CardItemContainer}>
                <View style={styles.FieldTextWrapper}>
                  <Text style={styles.TransText}>{header}</Text>
                  <Text style={styles.DescText}>{description}</Text>
                </View>
                <View style={styles.RowCenter}>
                  {amount && !!value && !editable && <Text style={styles.InputContainerText}>{'\u20B9'}</Text>}
                  <ResponsibleGamingInput amount={amount} value={value} onChangeText={onChangeText} editText={editable}/>
                </View>
              </View>
              <View style={styles.ErrorContainer}>
                {!!errorText && editable && (<Text numberOfLines={1} style={styles.ErrorText}>{errorText}</Text>)}
              </View>
            </View>
          )
        })}
      </CardView>
    </View>
  )
})

export const DepositLimit: React.FunctionComponent<DepositLimitProps> = observer(() => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const navigation = useNavigation()
  const store = useStores()
  const {
    isDepositLimitDataLoading,
    editStore,
    isPostDepositLimitDataLoading,
    isUserInCooldown,
    errors,
    isDecreaseLimitMode,
    daysForCooldown,
    updatedDate,
    originalStore,
    depositLevel,
    isEditable
  } = store.ResponsibleGamingStore.DepositLimitStore
  const { kycRemainingSteps } = store.UserStore
  const { responsibleGamingConfig } = store.AppStaticConfigStore

  const fomData = editStore
  const textUpdater = useCallback((key, type) => {
    return (text) => {
      store.ResponsibleGamingStore.DepositLimitStore.handleValueChange(type, key, text)
    }
  }, [])

  const getFieldError = (key, errorType) => {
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

  useEffect(() => {
    store.ResponsibleGamingStore.DepositLimitStore.getDepositLimitData(screenId)
    store.UserStore.getKycRemainingSteps()
    return () => {
      store.ResponsibleGamingStore.DepositLimitStore.setEditable(DEPOSIT_LIMIT_DEFAULT_EDIT_STATE)
      store.ResponsibleGamingStore.DepositLimitStore.clearErrors()
    }
  }, [])

  const renderPopUpForDepositLimitChanges = () => {
    return (
      <View style={styles.PopUpContent}>
        <Text style={styles.PopUpMessage}>You have made the following changes in deposit limit, please click on agree button to confirm the same.</Text>
        {editStore[DEPOSIT_LIMIT_TYPES.LIMIT_PER_TRANSACTION][DEPOSIT_LIMIT_KEYS.DEPOSIT_LIMIT_AMOUNT] !== originalStore[DEPOSIT_LIMIT_TYPES.LIMIT_PER_TRANSACTION][DEPOSIT_LIMIT_KEYS.DEPOSIT_LIMIT_AMOUNT] && <View style={styles.PopUpRowView}>
          <View style={styles.PopUpFirstColumnHeader}>
            <Text style={styles.PopUpHeaderText}>Limit/Transaction</Text>
          </View>
          <View style={styles.PopUpTwoColumnHeader}>
            <Text style={styles.PopUpHeaderText}>{editStore[DEPOSIT_LIMIT_TYPES.LIMIT_PER_TRANSACTION][DEPOSIT_LIMIT_KEYS.DEPOSIT_LIMIT_AMOUNT]}</Text>
          </View>
        </View>}
        {(editStore[DEPOSIT_LIMIT_TYPES.LIMIT_PER_DAY][DEPOSIT_LIMIT_KEYS.NUMBER_OF_TRANSACTION] !== originalStore[DEPOSIT_LIMIT_TYPES.LIMIT_PER_DAY][DEPOSIT_LIMIT_KEYS.NUMBER_OF_TRANSACTION] ||
          editStore[DEPOSIT_LIMIT_TYPES.LIMIT_PER_DAY][DEPOSIT_LIMIT_KEYS.DEPOSIT_LIMIT_AMOUNT] !== originalStore[DEPOSIT_LIMIT_TYPES.LIMIT_PER_DAY][DEPOSIT_LIMIT_KEYS.DEPOSIT_LIMIT_AMOUNT]) &&
          <View style={styles.PopUpRowView}>
            <View style={styles.PopUpFirstColumnHeader}>
              <Text style={styles.PopUpHeaderText}>Limit/Day</Text>
            </View>
            {editStore[DEPOSIT_LIMIT_TYPES.LIMIT_PER_DAY][DEPOSIT_LIMIT_KEYS.NUMBER_OF_TRANSACTION] !== originalStore[DEPOSIT_LIMIT_TYPES.LIMIT_PER_DAY][DEPOSIT_LIMIT_KEYS.NUMBER_OF_TRANSACTION] &&
              <View style={styles.PopUpSecondColumnHeader}>
                <Text style={styles.PopUpHeaderText}>{editStore[DEPOSIT_LIMIT_TYPES.LIMIT_PER_DAY][DEPOSIT_LIMIT_KEYS.NUMBER_OF_TRANSACTION]}</Text>
              </View>
            }
            {editStore[DEPOSIT_LIMIT_TYPES.LIMIT_PER_DAY][DEPOSIT_LIMIT_KEYS.DEPOSIT_LIMIT_AMOUNT] !== originalStore[DEPOSIT_LIMIT_TYPES.LIMIT_PER_DAY][DEPOSIT_LIMIT_KEYS.DEPOSIT_LIMIT_AMOUNT] &&
              <View style={styles.PopUpThirdColumnHeader}>
                <Text style={styles.PopUpHeaderText}>{editStore[DEPOSIT_LIMIT_TYPES.LIMIT_PER_DAY][DEPOSIT_LIMIT_KEYS.DEPOSIT_LIMIT_AMOUNT]}</Text>
              </View>
            }
        </View>}
        {(editStore[DEPOSIT_LIMIT_TYPES.LIMIT_PER_WEEK][DEPOSIT_LIMIT_KEYS.NUMBER_OF_TRANSACTION] !== originalStore[DEPOSIT_LIMIT_TYPES.LIMIT_PER_WEEK][DEPOSIT_LIMIT_KEYS.NUMBER_OF_TRANSACTION] ||
            editStore[DEPOSIT_LIMIT_TYPES.LIMIT_PER_WEEK][DEPOSIT_LIMIT_KEYS.DEPOSIT_LIMIT_AMOUNT] !== originalStore[DEPOSIT_LIMIT_TYPES.LIMIT_PER_WEEK][DEPOSIT_LIMIT_KEYS.DEPOSIT_LIMIT_AMOUNT]) &&
          <View style={styles.PopUpRowView}>
            <View style={styles.PopUpFirstColumnHeader}>
              <Text style={styles.PopUpHeaderText}>Limit/Week</Text>
            </View>
            {editStore[DEPOSIT_LIMIT_TYPES.LIMIT_PER_WEEK][DEPOSIT_LIMIT_KEYS.NUMBER_OF_TRANSACTION] !== originalStore[DEPOSIT_LIMIT_TYPES.LIMIT_PER_WEEK][DEPOSIT_LIMIT_KEYS.NUMBER_OF_TRANSACTION] &&
              <View style={styles.PopUpSecondColumnHeader}>
                <Text style={styles.PopUpHeaderText}>{editStore[DEPOSIT_LIMIT_TYPES.LIMIT_PER_WEEK][DEPOSIT_LIMIT_KEYS.NUMBER_OF_TRANSACTION]}</Text>
              </View>
            }
            {editStore[DEPOSIT_LIMIT_TYPES.LIMIT_PER_WEEK][DEPOSIT_LIMIT_KEYS.DEPOSIT_LIMIT_AMOUNT] !== originalStore[DEPOSIT_LIMIT_TYPES.LIMIT_PER_WEEK][DEPOSIT_LIMIT_KEYS.DEPOSIT_LIMIT_AMOUNT] &&
              <View style={styles.PopUpThirdColumnHeader}>
                <Text style={styles.PopUpHeaderText}>{editStore[DEPOSIT_LIMIT_TYPES.LIMIT_PER_WEEK][DEPOSIT_LIMIT_KEYS.DEPOSIT_LIMIT_AMOUNT]}</Text>
              </View>
            }
          </View>}
        {(editStore[DEPOSIT_LIMIT_TYPES.LIMIT_PER_MONTH][DEPOSIT_LIMIT_KEYS.NUMBER_OF_TRANSACTION] !== originalStore[DEPOSIT_LIMIT_TYPES.LIMIT_PER_MONTH][DEPOSIT_LIMIT_KEYS.NUMBER_OF_TRANSACTION] ||
            editStore[DEPOSIT_LIMIT_TYPES.LIMIT_PER_MONTH][DEPOSIT_LIMIT_KEYS.DEPOSIT_LIMIT_AMOUNT] !== originalStore[DEPOSIT_LIMIT_TYPES.LIMIT_PER_MONTH][DEPOSIT_LIMIT_KEYS.DEPOSIT_LIMIT_AMOUNT]) &&
          <View style={styles.PopUpRowView}>
            <View style={styles.PopUpFirstColumnHeader}>
              <Text style={styles.PopUpHeaderText}>Limit/Day</Text>
            </View>
            {editStore[DEPOSIT_LIMIT_TYPES.LIMIT_PER_MONTH][DEPOSIT_LIMIT_KEYS.NUMBER_OF_TRANSACTION] !== originalStore[DEPOSIT_LIMIT_TYPES.LIMIT_PER_MONTH][DEPOSIT_LIMIT_KEYS.NUMBER_OF_TRANSACTION] &&
              <View style={styles.PopUpSecondColumnHeader}>
                <Text style={styles.PopUpHeaderText}>{editStore[DEPOSIT_LIMIT_TYPES.LIMIT_PER_MONTH][DEPOSIT_LIMIT_KEYS.NUMBER_OF_TRANSACTION]}</Text>
              </View>
            }
            {editStore[DEPOSIT_LIMIT_TYPES.LIMIT_PER_MONTH][DEPOSIT_LIMIT_KEYS.DEPOSIT_LIMIT_AMOUNT] !== originalStore[DEPOSIT_LIMIT_TYPES.LIMIT_PER_MONTH][DEPOSIT_LIMIT_KEYS.DEPOSIT_LIMIT_AMOUNT] &&
              <View style={styles.PopUpThirdColumnHeader}>
                <Text style={styles.PopUpHeaderText}>{editStore[DEPOSIT_LIMIT_TYPES.LIMIT_PER_MONTH][DEPOSIT_LIMIT_KEYS.DEPOSIT_LIMIT_AMOUNT]}</Text>
              </View>
            }
          </View>}
      </View>
    )
  }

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
      renderCustomView: renderPopUpForDepositLimitChanges,
    })
  }
  const showIncreaseLimitSurityPopup = () => {
    store.ToasterStore.showDialog({
      id: 'screenId',
      status: DIALOG_STATE.REQUESTED,
      header: 'responsibleGaming.surityLimitChangesHeader',
      message: 'responsibleGaming.surityLimitChangesMessage',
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
            ((editStore.limitPerDay.depositLimitAmount !== originalStore.limitPerDay.depositLimitAmount) && (editStore.limitPerDay.depositLimitAmount > responsibleGamingConfig.catA.maxLimitPerDay)) ||
            ((editStore.limitPerMonth.depositLimitAmount !== originalStore.limitPerMonth.depositLimitAmount) && (editStore.limitPerMonth.depositLimitAmount > responsibleGamingConfig.catA.maxLimitPerMonth)) ||
            ((editStore.limitPerWeek.depositLimitAmount !== originalStore.limitPerWeek.depositLimitAmount) && (editStore.limitPerWeek.depositLimitAmount > responsibleGamingConfig.catA.maxLimitPerWeek))
          ) {
            showDeclarationForm = true
          }
        } else if (depositLevel === PLAYER_CATEGORY.B) {
          if (
            ((editStore.limitPerDay.depositLimitAmount !== originalStore.limitPerDay.depositLimitAmount) && (editStore.limitPerDay.depositLimitAmount > responsibleGamingConfig.catB.maxLimitPerDay)) ||
            ((editStore.limitPerMonth.depositLimitAmount !== originalStore.limitPerMonth.depositLimitAmount) && (editStore.limitPerMonth.depositLimitAmount > responsibleGamingConfig.catB.maxLimitPerMonth)) ||
            ((editStore.limitPerWeek.depositLimitAmount !== originalStore.limitPerWeek.depositLimitAmount) && (editStore.limitPerWeek.depositLimitAmount > responsibleGamingConfig.catB.maxLimitPerWeek))
          ) {
            showDeclarationForm = true
          }
        } else if (depositLevel === PLAYER_CATEGORY.C) {
          if (
            (editStore.limitPerDay.depositLimitAmount !== originalStore.limitPerDay.depositLimitAmount) ||
            (editStore.limitPerMonth.depositLimitAmount !== originalStore.limitPerMonth.depositLimitAmount) ||
            (editStore.limitPerWeek.depositLimitAmount !== originalStore.limitPerWeek.depositLimitAmount)
          ) {
            showDeclarationForm = true
          }
        }
      }
      showDeclarationForm
        ? navigation.navigate('DeclarationForm', { depositLimitFields: JSON.parse(JSON.stringify(depositLimitFields)) })
        : showIncreaseLimitSurityPopup()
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
        id: screenId,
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
    trackCustomEventFirebase(TRACK_EVENTS.KYC_POPUP_CLICK, store.AuthStore,
      {
        clicked_item_text: 'PROCEED'
      }
    )
    navigation.navigate('DrawerKycWrapper')
  }

  const showKycPendingModal = (increaseMode) => {
    store.ToasterStore.showDialog({
      id: screenId,
      status: DIALOG_STATE.FAILURE,
      header: 'accountApi.kycPendingHeader',
      message: increaseMode ? 'accountApi.kycPendingIncreaseDepositLimitMessage' : 'accountApi.kycPendingDecreaseDepositLimitMessage',
      note: null,
      buttons: [
        {
          actionText: 'PROCEED',
          action: onNavigation,
        },
        {
          actionText: 'CANCEL',
          action: () => {
            trackCustomEventFirebase(TRACK_EVENTS.KYC_POPUP_CLICK, store.AuthStore,
              {
                clicked_item_text: 'CANCEL'
              }
            )
          },
          style: { button: styles.DialogCancelButton, text: styles.DialogCancelText },
        },
      ]
    })
  }

  const onDecreaseLimit = () => {
    store.ResponsibleGamingStore.DepositLimitStore.resetEditStore()
    if (!kycRemainingSteps.kycRemainingStep) {
      store.ResponsibleGamingStore.DepositLimitStore.setEditable({ countLimits: true, transactionsLimits: true })
      store.ResponsibleGamingStore.DepositLimitStore.updateDecreaseLimitMode(true)
    } else {
      showKycPendingModal(false)
    }
  }

  const onIncreaseLimit = () => {
    store.ResponsibleGamingStore.DepositLimitStore.resetEditStore()
    if (!kycRemainingSteps.kycRemainingStep) {
      openIncreasedModal()
    } else {
      showKycPendingModal(true)
    }
  }

  return (
    <View style={styles.ScreenContainer}>
      {
        (isDepositLimitDataLoading || isPostDepositLimitDataLoading) ? (
          <LoadProgress visible={true}/>
        ) : (
          <>
            <KeyboardAvoidingView
              behavior={'padding'}
              style={styles.KeyboardAvoidingView}
              enabled={!(Device.isAndroid && [28, 29].includes(Number(Platform.Version))) }
              keyboardVerticalOffset={150}
            >
              <ScrollView style={styles.ScrollView}>
                <View style={styles.UpperInnerContainer}>
                  <CustomTouchableOpacity onPress={onIncreaseLimit} style={[styles.LimitButton, styles.IncreaseLimit, !!kycRemainingSteps.kycRemainingStep && styles.GreyedOutBox]}>
                    <Icon name={'arrow-up'} color={colors.palette.green22} />
                    <Text style={[styles.LimitText, styles.IncreaseLimitText]}> Increase My Limit</Text>
                  </CustomTouchableOpacity>
                  <CustomTouchableOpacity style={[styles.LimitButton, styles.DecreaseLimit]} onPress={onDecreaseLimit}>
                    <Icon name={'arrow-up'} style={styles.Rotate180} color={colors.palette.redD5} />
                    <Text style={[styles.LimitText, styles.DecreaseLimitText]}>Decrease My Limit</Text>
                  </CustomTouchableOpacity>
                </View>
                {
                  depositLimitFields.map((item, index) => <ListItem key={`${index}`} {...item} />)
                }
              </ScrollView>

            </KeyboardAvoidingView>
            {
              (isEditable.countLimits || isEditable.transactionsLimits) && (
                <CardView style={styles.FooterContainer}>
                  <CustomTouchableOpacity disabled={!isSubmitEnabled()} onPress={saveUpdatedLimit} style={[styles.ButtonContainer, !isSubmitEnabled() && styles.DisableButton]}>
                    <Text style={styles.ButtonText}>SUBMIT</Text>
                  </CustomTouchableOpacity>
                  <Text style={styles.FooterText}>
                    By clicking save, I confirm my self-exclusion and agree to
                    <Text style={styles.TermsText}> PokerBaazi’s Terms & Conditions </Text>
                    of Responsible Gaming
                  </Text>
                </CardView>
              )
            }
        </>
        )
      }
    </View>
  )
})
