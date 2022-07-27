import React, { memo, useCallback, useEffect, useState } from 'react'
import { Keyboard, KeyboardAvoidingView, Text, View } from 'react-native'
import { useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'

import { BetterInput, CardView, CustomTouchableOpacity, LoadProgress } from '@components'
import { convertNumberToCommasKLC, cooldownDaysCalculator, ScrollView, trackCustomEventFirebase, TRACK_EVENTS } from '@utils'
import { useStores } from '@models'
import { Icon, useTheme } from '@theme'
import { DIALOG_STATE } from '@constants'

import { makeStyles } from './deposit-limit.styles'
import { responsibleGamingConfig } from '../../../../models/app-static-config/responsible-gaming-config'

const TYPES = {
  LIMIT_PER_TRANSACTION: 'limitPerTransaction',
  LIMIT_PER_DAY: 'limitPerDay',
  LIMIT_PER_WEEK: 'limitPerWeek',
  LIMIT_PER_MONTH: 'limitPerMonth'
}

const KEYS = {
  DEPOSIT_LIMIT_AMOUNT: 'depositLimitAmount',
  NUMBER_OF_TRANSACTION: 'numberOfTransactions'
}

const ERROR = {
  DAY_LOWER_THAN_PER_TRANSACTION: 'dayLowerThanPerTransaction',
  WEEK_LOWER_THAN_PER_DAY: 'weekLowerThanPerDay',
  MONTH_LOWER_THAN_WEEK: 'monthLowerThanWeek',
  LIMIT_PER_TRANSACTION: 'limitPerTransaction'
}

const ERROR_MODE = {
  INCREASE_MODE: 'increaseMode',
  DECREASE_MODE: 'decreaseMode'
}
const screenId = 'ResponsibleGaming.DepositLimit'

export interface DepositLimitProps {}

const DEFAULT_EDIT_STATE = {
  countLimits: false,
  transactionsLimits: false
}

const fieldErrors = {
  depositLimitAmount: {
    limitPerTransaction: {
      increaseMode: 'Can\'t decrease limit under increase mode',
      decreaseMode: ''
    },
    dayLowerThanPerTransaction: {
      increaseMode: 'Can\'t decrease limit under increase mode',
      decreaseMode: 'Per day transaction cannot be less than per transaction amount'
    },
    weekLowerThanPerDay: {
      increaseMode: 'Can\'t decrease limit under increase mode',
      decreaseMode: 'Per week transaction cannot be less than per day transaction amount'
    },
    monthLowerThanWeek: {
      increaseMode: 'Can\'t decrease limit under increase mode',
      decreaseMode: 'Per month transaction cannot be less than per week transaction amount'
    }
  },
  numberOfTransactions: {
    limitPerTransaction: {
      increaseMode: '',
      decreaseMode: ''
    },
    dayLowerThanPerTransaction: {
      increaseMode: '',
      decreaseMode: 'Day transaction count must be 1'
    },
    weekLowerThanPerDay: {
      increaseMode: '',
      decreaseMode: 'Weekly count cannot be less than per day transaction count'
    },
    monthLowerThanWeek: {
      increaseMode: '',
      decreaseMode: 'Monthly count cannot be less than per week transaction count'
    }
  }
}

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
  } = store.ResponsibleGamingStore.DepositLimitStore
  const { kycRemainingSteps } = store.UserStore
  const fomData = editStore
  const [isEditable, setEditableBoolean] = useState(DEFAULT_EDIT_STATE)

  const textUpdater = useCallback((key, type) => {
    return (text) => {
      store.ResponsibleGamingStore.DepositLimitStore.handleValueChange(type, key, text)
    }
  }, [])

  const getFieldError = (key, errorType) => {
    if (errors[key][errorType]) {
      const mode = isDecreaseLimitMode ? ERROR_MODE.DECREASE_MODE : ERROR_MODE.INCREASE_MODE
      return fieldErrors[key][errorType][mode]
    }
    return ''
  }

  const depositLimitFields = [
    {
      title: 'Limit/Transaction',
      fields: [
        {
          header: 'Transaction amount',
          description: 'Cannot be greater than limit per day/week/month',
          value: fomData[TYPES.LIMIT_PER_TRANSACTION][KEYS.DEPOSIT_LIMIT_AMOUNT],
          amount: true,
          onChangeText: textUpdater(KEYS.DEPOSIT_LIMIT_AMOUNT, TYPES.LIMIT_PER_TRANSACTION),
          editable: isEditable.transactionsLimits,
          errorText: getFieldError(KEYS.DEPOSIT_LIMIT_AMOUNT, ERROR.LIMIT_PER_TRANSACTION)
        }
      ]
    },
    {
      title: 'Limit/Day',
      fields: [
        {
          header: 'Transaction count',
          description: 'Cannot be greater than limit per week',
          value: fomData[TYPES.LIMIT_PER_DAY][KEYS.NUMBER_OF_TRANSACTION],
          onChangeText: textUpdater(KEYS.NUMBER_OF_TRANSACTION, TYPES.LIMIT_PER_DAY),
          editable: isEditable.countLimits,
          errorText: getFieldError(KEYS.NUMBER_OF_TRANSACTION, ERROR.DAY_LOWER_THAN_PER_TRANSACTION)
        },
        {
          header: 'Transaction amount',
          description: 'Cannot be greater than limit per week',
          amount: true,
          value: fomData[TYPES.LIMIT_PER_DAY][KEYS.DEPOSIT_LIMIT_AMOUNT],
          onChangeText: textUpdater(KEYS.DEPOSIT_LIMIT_AMOUNT, TYPES.LIMIT_PER_DAY),
          editable: isEditable.transactionsLimits,
          errorText: getFieldError(KEYS.DEPOSIT_LIMIT_AMOUNT, ERROR.DAY_LOWER_THAN_PER_TRANSACTION)
        }
      ]
    },
    {
      title: 'Limit/Week',
      fields: [
        {
          header: 'Transaction count',
          description: 'Cannot be greater than limit per month',
          value: fomData[TYPES.LIMIT_PER_WEEK][KEYS.NUMBER_OF_TRANSACTION],
          onChangeText: textUpdater(KEYS.NUMBER_OF_TRANSACTION, TYPES.LIMIT_PER_WEEK),
          editable: isEditable.countLimits,
          errorText: getFieldError(KEYS.NUMBER_OF_TRANSACTION, ERROR.WEEK_LOWER_THAN_PER_DAY)
        },
        {
          header: 'Transaction amount',
          description: 'Cannot be greater than limit per month',
          value: fomData[TYPES.LIMIT_PER_WEEK][KEYS.DEPOSIT_LIMIT_AMOUNT],
          amount: true,
          onChangeText: textUpdater(KEYS.DEPOSIT_LIMIT_AMOUNT, TYPES.LIMIT_PER_WEEK),
          editable: isEditable.transactionsLimits,
          errorText: getFieldError(KEYS.DEPOSIT_LIMIT_AMOUNT, ERROR.WEEK_LOWER_THAN_PER_DAY)
        }
      ]
    },
    {
      title: 'Limit/Month',
      fields: [
        {
          header: 'Transaction count',
          description: 'Cannot be less than limit per week/day/transaction',
          value: fomData[TYPES.LIMIT_PER_MONTH][KEYS.NUMBER_OF_TRANSACTION],
          onChangeText: textUpdater(KEYS.NUMBER_OF_TRANSACTION, TYPES.LIMIT_PER_MONTH),
          editable: isEditable.countLimits,
          errorText: getFieldError(KEYS.NUMBER_OF_TRANSACTION, ERROR.MONTH_LOWER_THAN_WEEK)
        },
        {
          header: 'Transaction amount',
          description: 'Cannot be less than limit per week/day/transaction',
          value: fomData[TYPES.LIMIT_PER_MONTH][KEYS.DEPOSIT_LIMIT_AMOUNT],
          amount: true,
          onChangeText: textUpdater(KEYS.DEPOSIT_LIMIT_AMOUNT, TYPES.LIMIT_PER_MONTH),
          editable: isEditable.transactionsLimits,
          errorText: getFieldError(KEYS.DEPOSIT_LIMIT_AMOUNT, ERROR.MONTH_LOWER_THAN_WEEK)
        }
      ]
    }
  ]

  useEffect(() => {
    store.ResponsibleGamingStore.DepositLimitStore.getDepositLimitData(screenId)
    store.UserStore.getKycRemainingSteps()
    return store.ResponsibleGamingStore.DepositLimitStore.clearErrors
  }, [])

  const showIncreaseLimitConfirmPopup = () => {
    store.ToasterStore.showDialog({
      id: 'screenId',
      status: DIALOG_STATE.REQUESTED,
      header: 'responsibleGaming.confirmLimitChangesHeader',
      message: 'responsibleGaming.confirmLimitChangesMessage',
      note: null,
      buttons: [
        {
          actionText: 'CANCEL',
          style: { button: styles.CancelButton, text: styles.CancelText },
        },
        {
          actionText: 'AGREE',
          action: () => store.ResponsibleGamingStore.DepositLimitStore.postDepositLimitData(),
        },
      ],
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

    Object.values(KEYS).forEach(key => {
      Object.values(TYPES).forEach(type => {
        hasChanges = hasChanges || editStore[type][key] !== originalStore[type][key]
      })
      Object.values(ERROR).forEach(error => {
        hasError = hasError || errors[key][error]
      })
    })

    return !hasError && hasChanges
  }

  const saveUpdatedLimit = () => {
    if (isSubmitEnabled()) {
      let showDeclarationForm = false
      if (!isDecreaseLimitMode) {
        switch (depositLevel) {
          case 'CAT_A': {
            if ((editStore.limitPerDay.depositLimitAmount > responsibleGamingConfig.catA_maxLimitPerDay) || (editStore.limitPerMonth.depositLimitAmount > responsibleGamingConfig.catA_maxLimitPerMonth) || (editStore.limitPerWeek.depositLimitAmount > responsibleGamingConfig.catA_maxLimitPerWeek))
              showDeclarationForm = true
            break
          }
          case 'CAT_B': {
            if ((editStore.limitPerDay.depositLimitAmount > responsibleGamingConfig.catB_maxLimitPerDay) || (editStore.limitPerMonth.depositLimitAmount > responsibleGamingConfig.catB_maxLimitPerMonth) || (editStore.limitPerWeek.depositLimitAmount > responsibleGamingConfig.catB_maxLimitPerWeek))
              showDeclarationForm = true
            break
          }
          case 'CAT_C': {
            showDeclarationForm = true
            break
          }
          default:
            showDeclarationForm = false
        }
      }
      setEditableBoolean(DEFAULT_EDIT_STATE)
      showDeclarationForm ? navigation.navigate('DeclarationForm', { depositLimitFields: JSON.parse(JSON.stringify(depositLimitFields)) })
        : showIncreaseLimitSurityPopup()
    }
  }

  const openIncreasedModal = () => {
    if (isUserInCooldown) {
      const coolDownDays = daysForCooldown - cooldownDaysCalculator(updatedDate)
      store.ToasterStore.showDialog({
        id: screenId,
        status: DIALOG_STATE.FAILURE,
        header: 'accountApi.coolDownPeriodHeader',
        message: 'accountApi.coolDownPeriodMessage',
        dynamicValues: { message: { 'COOLDOWN_TIME': `${coolDownDays} day${coolDownDays > 1 ? 's' : ''}` } }
      })
    } else {
      store.ResponsibleGamingStore.DepositLimitStore.updateDecreaseLimitMode(false)
      setEditableBoolean({ countLimits: true, transactionsLimits: true })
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

  const showKycPendingModal = () => {
    store.ToasterStore.showDialog({
      id: screenId,
      status: DIALOG_STATE.FAILURE,
      header: 'accountApi.kycPendingHeader',
      message: 'accountApi.kycPendingIncreaseDepositLimitMessage',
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
          style: { button: styles.CancelKYCButton, text: styles.CancelKYCText },
        },
      ]
    })
  }

  const onDecreaseLimit = () => {
    store.ResponsibleGamingStore.DepositLimitStore.resetEditStore()
    if (!kycRemainingSteps.kycRemainingStep) {
      setEditableBoolean({ countLimits: true, transactionsLimits: true })
      store.ResponsibleGamingStore.DepositLimitStore.updateDecreaseLimitMode(true)
    } else {
      showKycPendingModal()
    }
  }

  const onIncreaseLimit = () => {
    store.ResponsibleGamingStore.DepositLimitStore.resetEditStore()
    if (!kycRemainingSteps.kycRemainingStep) {
      openIncreasedModal()
    } else {
      showKycPendingModal()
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
              behavior={'height'}
              style={styles.KeyboardAvoidingView}
              contentContainerStyle={styles.FullFlex}
              keyboardVerticalOffset={100}
            >
              <ScrollView style={styles.FullFlex}>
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
