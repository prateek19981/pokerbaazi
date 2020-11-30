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
import { BetterInput, CardView, ScreenHeader, SwipeModal } from '@components'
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
const Care = require('../../assets/care/Care.png')

const POPUP_STR = {
  title: 'Increase Deposit Limits',
  info: 'Your current deposit limits will be increased by 2X',
  note: 'By clicking Submit, I agree to PokerBaazi’s T&C of responsible gaming',
  button: 'SUBMIT REQUEST'
}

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

export interface DepositLimitProps {
  snackbarRef: any,
  modalRef: any
}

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
  const { snackbarRef, modalRef } = props
  const {
    getDespositLimitData,
    isDepositLimitDataLoading,
    originalStore,
    updateDecreaseLimitMode,
    updateEditStore,
    postDepositLimitData,
    editStore,
    updateIncreaseLimitMode,
    handleValueChange,
  } = rootStore.ResponsibleGamingStore.depositLimitStore
  const [increased, setIncreased] = useState(false)
  const [temp, setTemp] = useState<DepositLimit>(null)
  const [fomData, setFormData] = useState<DepositLimit>(editStore)
  const [editText, setEditText] = useState(false)
  const [showSaveButton, setShowSaveButton] = useState(false)

  const snackbarVisibility = useCallback((bool) => {
    const message = increased ? 'Your deposit limits have been increased successfully' : 'Your deposit limits have been decreased successfully'
    const setVisibility = snackbarRef.current?.setVisibility
    setVisibility(bool, message)
  }, [snackbarRef])

  let clearTimer
  const openModal = () => {
    // let finalData = fomData
    // const iterate = (obj, name = null) => {
    //   Object.keys(obj).forEach(key => {
    //     if (typeof obj[key] === 'object') {
    //       iterate(obj[key], key)
    //     } else {
    //       if (!obj[key]) {
    //         finalData = {
    //           ...finalData,
    //           [name]: {
    //             ...finalData[name],
    //             [key]: temp[name][key],
    //           },
    //         }
    //       }
    //     }
    //   })
    // }
    //
    // iterate(finalData)
    //
    // setFormData(finalData)
    snackbarVisibility(true)
    clearTimer = setTimeout(() => {
      // setIncreased(false)
      snackbarVisibility(false)
    }, 5000)
  }

  const onCloseIncreased = async () => {
    postDepositLimitData('post edit Store')
    await openModal()
  }

  const setModalVisible = useCallback((bool) => {
    const setModalVisibility = modalRef.current?.setModalVisibility
    setModalVisibility(bool, POPUP_STR, onCloseIncreased)
  }, [modalRef])

  useEffect(() => { getDespositLimitData('get deposit limit') }, [])

  useEffect(() => clearTimeout(clearTimer), [])

  const saveDecreasedLimit = () => {
    setEditText(false)
    setShowSaveButton(false)
    postDepositLimitData('post edit Store')
    openModal()
  }

  const openIncreasedModal = () => {
    updateIncreaseLimitMode(true)
    setIncreased(true)
    setModalVisible(true)
    setEditText(false)
    setShowSaveButton(false)
  }

  const openDecreasedModal = () => {
    setTemp({ ...fomData })
    setEditText(true)
    setIncreased(false)
    setShowSaveButton(true)
    updateDecreaseLimitMode(true)
  }

  const textUpdater = useCallback((key, type) => {
    return useCallback((text) => {
      handleValueChange(type, key, text)
    }, [])
  }, [])

  return (
    <SafeAreaView edges={Device.isIOS ? ['bottom'] : []} style={{ flex: 1 }}>
      <View style={styles.MainContainer}>
        <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : null} style={styles.FullFlex}>
          <View style={styles.Container}>
            <View style={styles.UpperInnerContainer}>
              <TouchableOpacity onPress={openIncreasedModal} style={[styles.LimitButton, styles.IncreaseLimit]}>
                <Icon name={'arrow-up'} color={colors.palette.green22} />
                <Text style={[styles.LimitText, styles.IncreaseLimitText]}> Request Limit Increase</Text>
              </TouchableOpacity>
              <TouchableOpacity style={[styles.LimitButton, styles.DecreaeLimit]} onPress={openDecreasedModal}>
                <Icon name={'arrow-up'} style={styles.Rotate180} color={colors.palette.redD5} />
                <Text style={[styles.LimitText, styles.DecreaeLimitText]}>Decrease Limit</Text>
              </TouchableOpacity>
            </View>
            <ScrollView keyboardShouldPersistTaps={'handled'} style={styles.ScrollView}>
              {[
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
                      desciption: 'Cannot be greater than limit per week/month',
                      value: fomData[TYPES.LIMIT_PER_DAY][KEYS.NUMBER_OF_TRANSACTION],
                      onChangeText: textUpdater(KEYS.NUMBER_OF_TRANSACTION, TYPES.LIMIT_PER_DAY),
                      editable: editText
                    },
                    {
                      header: 'Transaction amount',
                      desciption: 'Cannot be greater than limit per week/month',
                      amount: true,
                      value: fomData[TYPES.LIMIT_PER_DAY][KEYS.DEPOSIT_LIMIT_AMOUNT],
                      onChangeText: textUpdater(KEYS.DEPOSIT_LIMIT_AMOUNT, TYPES.LIMIT_PER_DAY),
                      editable: editText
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
                      editable: editText
                    },
                    {
                      header: 'Transaction amount',
                      desciption: 'Cannot be greater than limit per month',
                      value: fomData[TYPES.LIMIT_PER_WEEK][KEYS.DEPOSIT_LIMIT_AMOUNT],
                      amount: true,
                      onChangeText: textUpdater(KEYS.DEPOSIT_LIMIT_AMOUNT, TYPES.LIMIT_PER_WEEK),
                      editable: editText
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
                      editable: editText
                    },
                    {
                      header: 'Transaction amount',
                      desciption: 'Cannot be less than limit per week/day/transaction',
                      value: fomData[TYPES.LIMIT_PER_MONTH][KEYS.DEPOSIT_LIMIT_AMOUNT],
                      amount: true,
                      onChangeText: textUpdater(KEYS.DEPOSIT_LIMIT_AMOUNT, TYPES.LIMIT_PER_MONTH),
                      editable: editText
                    }
                  ]
                }
              ].map((item, index) => {
                return <ListItem key={`${index}`} {...item} />
              })}
              {showSaveButton && (
                <TouchableOpacity onPress={saveDecreasedLimit} style={styles.ButtonContainer}>
                  <Text style={styles.ButtonText}>SAVE</Text>
                </TouchableOpacity>
              )}
              {showSaveButton && (
                <Text style={styles.FooterText}>
                  By clicking save, I confirm my self-exclusion and agree to have read
                  <Text style={styles.TermsText}> PokerBaazi’s Terms & Conditions </Text>
                  of Responsible Gaming
                </Text>
              )}
            </ScrollView>
          </View>
        </KeyboardAvoidingView>
      </View>
    </SafeAreaView>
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
        {fields.map(({ header = '', desciption = '', value, amount, onChangeText = () => {}, editable }, index) => {
          return (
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
