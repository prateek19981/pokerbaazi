import React, { useState } from 'react'
import { Keyboard, Text, TouchableOpacity, View } from 'react-native'

import { AddCashItemProps } from './add-cash-item.props'
import { styles } from './add-cash-item.styles'
import { useStores } from '@models'
import { BetterInput, CardView } from '@components'
import { colors, Icon } from '@theme'
import { config } from '@config'
import { convertNumberToCommasKLC } from '@utils'
import { SNACKBAR_STATUS } from '@constants'
import CashierTopArrow from '../../assets/cashier-top-arrow.svg'

const ScreenId = 'AddCashTutorial'

export const AddCashItem: React.FunctionComponent<AddCashItemProps> = (props) => {
  const { appNavRef } = props

  const store = useStores()
  const { setShowTutorial, setScreenTutorialDone, setCurrentScreen } = store.AuthStore

  const {
    appliedDepositCode,
    minDepositForAppliedCode,
    lastTransaction,
    amountSuggestions,
  } = store.PaymentStore
  const { bannedState, suggestedAddCashAmounts } = store.AppStaticConfigStore
  const { minimumDeposit } = store.CashierStore
  const { showSnackbar } = store.ToasterStore
  const isLastDepositFailed = lastTransaction.paymentStatus?.toLowerCase() === 'failed'
  /* const {
    couponApplied = isLastDepositFailed ? lastTransaction.appliedDepositCode : '',
    amount = isLastDepositFailed ? lastTransaction.amount : '',
    couponMinDeposit = isLastDepositFailed ? lastTransaction.minDepositForAppliedCode : '',
    goBackRoute,
    goBackRouteParams,
  } = route.params || {} */
  const amount = isLastDepositFailed ? lastTransaction.amount : ''
  const [value, onChangeText] = useState(amount + '')
  const [defaultValue, pushDefaultValue] = useState('')

  const getBannedStateText = () => {
    const states = [...bannedState]
    const length = states.length
    if (states.length > 1) {
      states[length - 2] = states[length - 2] + ' or ' + states[length - 1]
      states.pop()
    }
    return states.join(', ')
  }

  const onAddCash = async () => {
    Keyboard.dismiss()
    store.PaymentStore.updateDepositAmount(parseInt(value))
    if (+value < minimumDeposit || +value < minDepositForAppliedCode) {
      showSnackbar({
        id: ScreenId,
        status: SNACKBAR_STATUS.ERROR,
        error: 'accountApi.addCashMinimumDepositValidation',
        dynamicValues: { 'AMOUNT': Math.max(minDepositForAppliedCode, minimumDeposit) },
      })
    } else {
      const isValid = await store.PaymentStore.validateDepositAmount(ScreenId)
      if (isValid) {
        setScreenTutorialDone("Add Cash")
        // setCurrentScreen('Payment Method')
        appNavRef.current.navigate('CashierAddCashMethod')
      }
    }
  }

  return (
    <TouchableOpacity style={{ height: '100%', paddingTop: 145 }} onPress={() => {
      setShowTutorial(false)
      setScreenTutorialDone("Add Cash")
    }}>
      <CardView style={styles.MainCardView}>
        <View style={styles.CouponContainer}>
          <BetterInput
            style={styles.TextInput}
            placeholderStyle={styles.TitleStyle}
            containerStyle={styles.BetterInputContainer}
            placeholderY={22}
            maxLength={6}
            placeholder='Amount'
            value={value.replace(/\s/g, '')}
            returnKeyType={'done'}
            isUnderline={false}
            leftIcon={<Text style={styles.MobilePrefixStaticText}>{'\u20B9'}</Text>}
            onChangeText={text => {
              if (/^\d*$/.test(text)) {
                onChangeText(text)
              }
            }}
            setValue={onChangeText}
            defaultValue={defaultValue}
            keyboardType={'number-pad'}
            rightIcon={
              appliedDepositCode ? (
                <View style={styles.CouponView}>
                  <Text style={styles.CouponCodeText}>{appliedDepositCode}</Text>
                  <TouchableOpacity onPress={() => store.PaymentStore.updateAppliedDepositCode('')}
                    style={styles.CrossButtonView}>
                    <Icon name={'header-cross-filled'} size={14} color={colors.palette.blue04} />
                  </TouchableOpacity>
                </View>
              ) : null
            }
            contextMenuHidden={true}
          />
        </View>

        <View style={styles.SeparatorView} />

        <View style={styles.AddDefaultMoneyContainer}>
          {(amountSuggestions || suggestedAddCashAmounts).map((item, index) => {
            return (
              <TouchableOpacity
                key={index}
                activeOpacity={config.BUTTON_ACTIVE_OPACITY}
                onPress={() => pushDefaultValue(String(item.amount || item))}
                style={styles.AddDefaultMoneyView}
              >
                <Text style={styles.AddDefaultMoneyText}>
                  {'\u20B9'}{convertNumberToCommasKLC(item.amount || item, false, true)}
                </Text>
              </TouchableOpacity>
            )
          })}
        </View>

        <TouchableOpacity
          activeOpacity={config.BUTTON_ACTIVE_OPACITY}
          style={styles.AddCashButton}
          onPress={onAddCash}
        >
          <Text style={styles.AddCashText}>ADD CASH</Text>
        </TouchableOpacity>

        <Text style={styles.DescriptiveText}>
          To play In PokerBaazi, you need to be 18 years or above, and not a resident of
          <Text style={styles.DescriptiveRedText}> {getBannedStateText()}</Text>
        </Text>
      </CardView>
      <View style={styles.BottomArrowView}>
        <View style={styles.WithdrawArrowView}>
          <CashierTopArrow />
        </View>
        <View style={styles.BottonArrowTextView}>
          <Text style={styles.ArrowText}>Enter the amount, tap ‘Add {'\n'} Cash’</Text>
        </View>
      </View>
    </TouchableOpacity>
  )
}
