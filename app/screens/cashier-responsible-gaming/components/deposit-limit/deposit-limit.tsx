import * as React from 'react'
import {
  Image,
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
  MONTH_LOWER_THAN_WEEK: 'monthLowerthanWeek'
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

export const DepositLimit: React.FunctionComponent<DepositLimitProps> = observer(props => {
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
    errors
  } = rootStore.ResponsibleGamingStore.depositLimitStore
  useToaster(ScreenID, rootStore.ResponsibleGamingStore.depositLimitStore)
  const [fomData, setFormData] = useState<DepositLimit>(editStore)
  const [editText, setEditText] = useState(false)

  useEffect(() => { getDespositLimitData(ScreenID) }, [])

  const saveDecreasedLimit = () => {
    setEditText(false)
    postDepositLimitData(ScreenID)
  }

  const openIncreasedModal = () => {
    if (isUserInCooldown) {
      showDialog(ScreenID, DialogStateEnum.FAILURE, 'accountApi.coolDownPeriodHeader', 'accountApi.coolDownPeriodMessage')
    } else {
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
  }

  const onDecreaseLimit = () => {
    setEditText(true)
    updateDecreaseLimitMode(true)
  }

  const textUpdater = useCallback((key, type) => {
    return useCallback((text) => {
      handleValueChange(type, key, text)
    }, [])
  }, [])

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
          editable: editText
        }
      ]
    },
    {
      title: 'Limit/Day',
      fields: [
        {
          header: 'Transaction count',
          desciption: 'Cannot be greater than limit per transaction',
          value: fomData[TYPES.LIMIT_PER_DAY][KEYS.NUMBER_OF_TRANSACTION],
          onChangeText: textUpdater(KEYS.NUMBER_OF_TRANSACTION, TYPES.LIMIT_PER_DAY),
          editable: editText,
          errorText: errors[KEYS.NUMBER_OF_TRANSACTION][ERROR.DAY_LOWER_THAN_PER_TRANSACTION] ? 'Day transaction count must be 1' : ''
        },
        {
          header: 'Transaction amount',
          desciption: 'Cannot be greater than limit per transaction',
          amount: true,
          value: fomData[TYPES.LIMIT_PER_DAY][KEYS.DEPOSIT_LIMIT_AMOUNT],
          onChangeText: textUpdater(KEYS.DEPOSIT_LIMIT_AMOUNT, TYPES.LIMIT_PER_DAY),
          editable: editText,
          errorText: errors[KEYS.DEPOSIT_LIMIT_AMOUNT][ERROR.DAY_LOWER_THAN_PER_TRANSACTION] ? 'Per day transaction amount cannot be less than per transaction amount' : ''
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
          editable: editText,
          errorText: errors[KEYS.NUMBER_OF_TRANSACTION][ERROR.WEEK_LOWER_THAN_PER_DAY] ? 'Week transaction count cannot be less than per day transaction count' : ''
        },
        {
          header: 'Transaction amount',
          desciption: 'Cannot be greater than limit per month',
          value: fomData[TYPES.LIMIT_PER_WEEK][KEYS.DEPOSIT_LIMIT_AMOUNT],
          amount: true,
          onChangeText: textUpdater(KEYS.DEPOSIT_LIMIT_AMOUNT, TYPES.LIMIT_PER_WEEK),
          editable: editText,
          errorText: errors[KEYS.DEPOSIT_LIMIT_AMOUNT][ERROR.WEEK_LOWER_THAN_PER_DAY] ? 'Per week transaction amount cannot be less than per day transaction amount' : ''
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
          editable: editText,
          errorText: errors[KEYS.NUMBER_OF_TRANSACTION][ERROR.MONTH_LOWER_THAN_WEEK] ? 'Month transaction count cannot be less than per week transaction count' : ''
        },
        {
          header: 'Transaction amount',
          desciption: 'Cannot be less than limit per week/day/transaction',
          value: fomData[TYPES.LIMIT_PER_MONTH][KEYS.DEPOSIT_LIMIT_AMOUNT],
          amount: true,
          onChangeText: textUpdater(KEYS.DEPOSIT_LIMIT_AMOUNT, TYPES.LIMIT_PER_MONTH),
          editable: editText,
          errorText: errors[KEYS.DEPOSIT_LIMIT_AMOUNT][ERROR.MONTH_LOWER_THAN_WEEK] ? 'Per month transaction amount cannot be less than per week transaction amount' : ''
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
                <TouchableOpacity onPress={openIncreasedModal} style={[styles.LimitButton, styles.IncreaseLimit]}>
                  <Icon name={'arrow-up'} color={colors.palette.green22} />
                  <Text style={[styles.LimitText, styles.IncreaseLimitText]}> Request Limit Increase</Text>
                </TouchableOpacity>
                <TouchableOpacity style={[styles.LimitButton, styles.DecreaeLimit]} onPress={onDecreaseLimit}>
                  <Icon name={'arrow-up'} style={styles.Rotate180} color={colors.palette.redD5} />
                  <Text style={[styles.LimitText, styles.DecreaeLimitText]}>Decrease Limit</Text>
                </TouchableOpacity>
              </View>
              <ScrollView contentContainerStyle={styles.ScrollView}>
                {depositLimitFields.map((item, index) => {
                  return <ListItem key={`${index}`} {...item} />
                })}
              </ScrollView>
              {editText && (
                <CardView style={styles.FooterContainer}>
                  <TouchableOpacity onPress={saveDecreasedLimit} style={styles.ButtonContainer}>
                    <Text style={styles.ButtonText}>SAVE</Text>
                  </TouchableOpacity>
                  <Text style={styles.FooterText}>
                    By clicking save, I confirm my self-exclusion and agree to have read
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
                <View>
                  <Text style={styles.TransText}>{header}</Text>
                  <Text style={styles.DescText}>{desciption}</Text>
                </View>
                <View style={styles.RowCenter}>
                  {amount && !!value && !editable && <Text style={styles.InputContainerText}>{'\u20B9'}</Text>}
                  <ResponsibleGamingInput amount={amount} value={value} onChangeText={onChangeText} editText={editable}/>
                </View>
              </View>
              <View style={styles.ErrorContainer}>
                {!!errorText && editable && (<Text style={styles.ErrorText}>{errorText}</Text>)}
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
