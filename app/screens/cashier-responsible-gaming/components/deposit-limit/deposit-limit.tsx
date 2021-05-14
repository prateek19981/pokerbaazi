import * as React from 'react'
import {
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  Text,
  TouchableOpacity,
  View,
} from 'react-native'
import { BetterInput, CardView, LoadProgress, ScreenHeader, SwipeModal, useToaster } from '@components'
import { convertNumberToCommasKLC, Device } from '@utils'
import { SafeAreaView } from 'react-native-safe-area-context'
import { observer } from 'mobx-react-lite'
import { useStores } from '@models'
import { ScrollView } from 'react-native-gesture-handler'
import { styles } from './deposit-limit.styles'
import { colors, fonts, Icon } from '@theme'
import { memo, useCallback, useEffect, useMemo, useState } from 'react'
import { Button } from 'react-native-elements'
import { Modal } from '../modal/modal'
import { forEach } from 'ramda'
import { DialogStateEnum } from '../../../../models/constants'
import { useNavigation } from '@react-navigation/native'
import { cooldownDaysCalculator } from '../../../../services/account-api/utils'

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
  DAY_LOWER_THAN_PER_TRANSACTION: 'dayLowerthanPerTransaction',
  WEEK_LOWER_THAN_PER_DAY: 'weekLowerthanPerDay',
  MONTH_LOWER_THAN_WEEK: 'monthLowerthanWeek',
  LIMIT_PER_TRANSACTION: 'limitPerTransaction'
}

const ERROR_MODE = {
  INCREASE_MODE: 'increaseMode',
  DECREASE_MODE: 'decreaseMode'
}
const ScreenID = 'ResponsibleGaming.DepositLimit'

export interface DepositLimitProps {}

interface Limits {
  numberOfTransactions: string,
  depositLimitAmount: string,
}

interface DepositLimit {
  limitPerTransaction: Limits,
  limitPerDay: Limits,
  limitPerWeek: Limits,
  limitPerMonth: Limits,
}

const DEFAULT_EDIT_STATE = {
  countLimts: false,
  transactionsLimits: false
}

const fieldErrors = {
  depositLimitAmount: {
    limitPerTransaction: {
      increaseMode: 'Can\'t decrease limit under increase mode',
      decreaseMode: ''
    },
    dayLowerthanPerTransaction: {
      increaseMode: 'Can\'t decrease limit under increase mode',
      decreaseMode: 'Per day transaction cannot be less than per transaction amount'
    },
    weekLowerthanPerDay: {
      increaseMode: 'Can\'t decrease limit under increase mode',
      decreaseMode: 'Per week transaction cannot be less than per day transaction amount'
    },
    monthLowerthanWeek: {
      increaseMode: 'Can\'t decrease limit under increase mode',
      decreaseMode: 'Per month transaction cannot be less than per week transaction amount'
    }
  },
  numberOfTransactions: {
    limitPerTransaction: {
      increaseMode: '',
      decreaseMode: ''
    },
    dayLowerthanPerTransaction: {
      increaseMode: '',
      decreaseMode: 'Day transaction count must be 1'
    },
    weekLowerthanPerDay: {
      increaseMode: '',
      decreaseMode: 'Weekly count cannot be less than per day transaction count'
    },
    monthLowerthanWeek: {
      increaseMode: '',
      decreaseMode: 'Monthly count cannot be less than per week transaction count'
    }
  }
}

export const DepositLimit: React.FunctionComponent<DepositLimitProps> = observer(props => {
  const navigation = useNavigation()
  const rootStore = useStores()
  const {
    getDespositLimitData,
    isDepositLimitDataLoading,
    updateDecreaseLimitMode,
    postDepositLimitData,
    editStore,
    handleValueChange,
    showDialog,
    isPostDepositLimitDataLoading,
    isUserInCooldown,
    errors,
    clearErrors,
    isWinningPlayer,
    isDecreaseLimitMode,
    resetEditStore,
    daysForCooldown,
    updatedDate,
    showDynamicDialog,
    originalStore
  } = rootStore.ResponsibleGamingStore.depositLimitStore
  const { getKycRemainingSteps, kycRemainingSteps } = rootStore.UserStore

  useToaster(ScreenID, rootStore.ResponsibleGamingStore.depositLimitStore)
  const [fomData, setFormData] = useState<DepositLimit>(editStore)
  const [isEditable, setEditableBoolean] = useState(DEFAULT_EDIT_STATE)

  useEffect(() => {
    getDespositLimitData(ScreenID)
    getKycRemainingSteps(ScreenID)
    return clearErrors
  }, [])

  const saveUpdatedLimit = () => {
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
    if (!hasError && hasChanges) {
      setEditableBoolean(DEFAULT_EDIT_STATE)
      postDepositLimitData(ScreenID)
    }
  }

  const hasValueChanged = () => {
    let hasChanges = false
    Object.values(KEYS).forEach(key => {
      Object.values(TYPES).forEach(type => {
        hasChanges = hasChanges || editStore[type][key] !== originalStore[type][key]
      })
    })
    return hasChanges
  }

  const openTwoTimesIncreaseRequestModal = () => {
    showDialog(
      ScreenID,
      DialogStateEnum.REQUESTED,
      'accountApi.increaseDepositeLimitHeader',
      'accountApi.increaseDepositeLimitMessage',
      'accountApi.increaseDepositeLimitNote',
      [{
        actionText: 'SUBMIT REQUEST',
        action: () => {
          updateDecreaseLimitMode(false)
          postDepositLimitData(ScreenID)
        }
      }]
    )
  }

  const openIncreasedModal = () => {
    if (isUserInCooldown) {
      const coolDownDays = daysForCooldown - cooldownDaysCalculator(updatedDate)
      showDynamicDialog(
        ScreenID,
        DialogStateEnum.FAILURE,
        'accountApi.coolDownPeriodHeader',
        'accountApi.coolDownPeriodMessage',
        { message: { 'COOLDOWN_TIME': `${coolDownDays} day${coolDownDays > 1 ? 's' : ''}` } }
      )
    } else {
      if (isWinningPlayer) {
        updateDecreaseLimitMode(false)
        setEditableBoolean({ countLimts: false, transactionsLimits: true })
      } else {
        openTwoTimesIncreaseRequestModal()
      }
    }
  }

  const onNavigation = () => {
    if (kycRemainingSteps.kycRemainingStep === 4) {
      navigation.navigate('CashierVerifyAccount')
    } else {
      if (kycRemainingSteps.activeMethod === 'invoid') {
        navigation.navigate('DrawerKyc')
      } else if (kycRemainingSteps.activeMethod === 'manual') {
        navigation.navigate('DrawerKycPb')
      }
    }
  }

  const showKycPendingModal = () => {
    showDialog(
      ScreenID,
      DialogStateEnum.FAILURE,
      'accountApi.kycPendingHeader',
      'accountApi.kycPendingIncreaseDepositLimitMessage',
      null,
      [
        {
          actionText: 'PROCEED',
          action: onNavigation,
        },
        {
          actionText: 'CANCEL',
          action: () => {},
          style: { button: styles.CancelKYCButton, text: styles.CancelKYCText },
        },
      ]
    )
  }

  const onDecreaseLimit = () => {
    resetEditStore()
    setEditableBoolean({ countLimts: true, transactionsLimits: true })
    updateDecreaseLimitMode(true)
  }

  const onIncreaseLimit = () => {
    resetEditStore()
    if (!kycRemainingSteps.kycRemainingStep) {
      openIncreasedModal()
    } else {
      showKycPendingModal()
    }
  }

  const textUpdater = useCallback((key, type) => {
    return useCallback((text) => {
      handleValueChange(type, key, text)
    }, [])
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
          desciption: 'Cannot be greater than limit per day/week/month',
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
          desciption: 'Cannot be greater than limit per week',
          value: fomData[TYPES.LIMIT_PER_DAY][KEYS.NUMBER_OF_TRANSACTION],
          onChangeText: textUpdater(KEYS.NUMBER_OF_TRANSACTION, TYPES.LIMIT_PER_DAY),
          editable: isEditable.countLimts,
          errorText: getFieldError(KEYS.NUMBER_OF_TRANSACTION, ERROR.DAY_LOWER_THAN_PER_TRANSACTION)
        },
        {
          header: 'Transaction amount',
          desciption: 'Cannot be greater than limit per week',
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
          desciption: 'Cannot be greater than limit per month',
          value: fomData[TYPES.LIMIT_PER_WEEK][KEYS.NUMBER_OF_TRANSACTION],
          onChangeText: textUpdater(KEYS.NUMBER_OF_TRANSACTION, TYPES.LIMIT_PER_WEEK),
          editable: isEditable.countLimts,
          errorText: getFieldError(KEYS.NUMBER_OF_TRANSACTION, ERROR.WEEK_LOWER_THAN_PER_DAY)
        },
        {
          header: 'Transaction amount',
          desciption: 'Cannot be greater than limit per month',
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
          desciption: 'Cannot be less than limit per week/day/transaction',
          value: fomData[TYPES.LIMIT_PER_MONTH][KEYS.NUMBER_OF_TRANSACTION],
          onChangeText: textUpdater(KEYS.NUMBER_OF_TRANSACTION, TYPES.LIMIT_PER_MONTH),
          editable: isEditable.countLimts,
          errorText: getFieldError(KEYS.NUMBER_OF_TRANSACTION, ERROR.MONTH_LOWER_THAN_WEEK)
        },
        {
          header: 'Transaction amount',
          desciption: 'Cannot be less than limit per week/day/transaction',
          value: fomData[TYPES.LIMIT_PER_MONTH][KEYS.DEPOSIT_LIMIT_AMOUNT],
          amount: true,
          onChangeText: textUpdater(KEYS.DEPOSIT_LIMIT_AMOUNT, TYPES.LIMIT_PER_MONTH),
          editable: isEditable.transactionsLimits,
          errorText: getFieldError(KEYS.DEPOSIT_LIMIT_AMOUNT, ERROR.MONTH_LOWER_THAN_WEEK)
        }
      ]
    }
  ]

  return (
    <>
      { (isDepositLimitDataLoading || isPostDepositLimitDataLoading) ? (
        <LoadProgress visible={true}/>
      ) : (
        <View style={styles.MainContainer}>
          <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : null} style={styles.FullFlex}>
            <View style={styles.Container}>
              <View style={styles.UpperInnerContainer}>
                <TouchableOpacity onPress={onIncreaseLimit} style={[styles.LimitButton, styles.IncreaseLimit, !!kycRemainingSteps.kycRemainingStep && styles.GreyedOutBox]}>
                  <Icon name={'arrow-up'} color={colors.palette.green22} />
                  <Text style={[styles.LimitText, styles.IncreaseLimitText]}> Increase My Limit</Text>
                </TouchableOpacity>
                <TouchableOpacity style={[styles.LimitButton, styles.DecreaeLimit]} onPress={onDecreaseLimit}>
                  <Icon name={'arrow-up'} style={styles.Rotate180} color={colors.palette.redD5} />
                  <Text style={[styles.LimitText, styles.DecreaeLimitText]}>Decrease My Limit</Text>
                </TouchableOpacity>
              </View>
              <ScrollView contentContainerStyle={styles.ScrollView}>
                {depositLimitFields.map((item, index) => {
                  return <ListItem key={`${index}`} {...item} />
                })}
              </ScrollView>
              {(isEditable.countLimts || isEditable.transactionsLimits) && (
                <CardView style={styles.FooterContainer}>
                  <TouchableOpacity disabled={!hasValueChanged()} onPress={saveUpdatedLimit} style={[styles.ButtonContainer, !hasValueChanged() && styles.DisableButton]}>
                    <Text style={styles.ButtonText}>SAVE</Text>
                  </TouchableOpacity>
                  <Text style={styles.FooterText}>
                    By clicking save, I confirm my self-exclusion and agree to
                    <Text style={styles.TermsText}> PokerBaazi’s Terms & Conditions </Text>
                    of Responsible Gaming
                  </Text>
                </CardView>
              )}
            </View>
          </KeyboardAvoidingView>
        </View>
      )}
    </>
  )
})

interface ListItemProps {
  title: any,
  fields: any
}

const ListItem = memo((props: ListItemProps) => {
  const { title = '', fields = [] } = props || {}
  return (
    <View style={styles.CardWraper}>
      <Text style={styles.CardHeaderText}>{title}</Text>
      <CardView style={styles.CardInner}>
        {fields.map(({ header = '', desciption = '', value, amount, onChangeText = () => {}, editable, errorText = '' }, index) => {
          return (
            <View key={index} style={[styles.ItemContainer, index !== 0 && styles.FieldBetweenMargin]}>
              <View key={`${index}`} style={styles.CardItemContainer}>
                <View style={styles.FieldTextWrapper}>
                  <Text style={styles.TransText}>{header}</Text>
                  <Text style={styles.DescText}>{desciption}</Text>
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

const ResponsibleGamingInput = (props) => {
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
