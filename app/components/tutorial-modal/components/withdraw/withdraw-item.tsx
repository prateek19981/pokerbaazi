import React, { useState } from 'react'
import { Keyboard, Text, TouchableOpacity, View } from 'react-native'

import { WithdrawItemProps } from './withdraw-item.props'
import { styles } from './withdraw-item.styles'
import { useStores } from '@models'
import { BetterInput, CardView } from '@components'
import { DIALOG_STATE } from '@constants'
import debounce from 'lodash/debounce'
import CashierTopArrow from '../../assets/cashier-top-arrow.svg'

const screenId = 'WithdrawTutorial'

export const WithdrawItem: React.FunctionComponent<WithdrawItemProps> = (props) => {
  const { appNavRef } = props

  const store = useStores()

  const { totalBalance, withdrawableAmount, lockedAmount } = store.CashierStore
  const { setScreenTutorialDone, setShowTutorial, setCurrentScreen } = store.AuthStore
  const [withdrawalAmount, setWithdrawalAmount] = useState('')
  const { kycRemainingSteps, personalInformation } = store.UserStore
  const { showDialog } = store.ToasterStore

  const withdrawAmount = debounce(async () => {
    await store.WithDrawStore.updateAmountToWithDraw(withdrawalAmount)
    await store.WithDrawStore.postWithdrawAmount(screenId)
  }, 500)

  const onWithdraw = async () => {
    Keyboard.dismiss()
    setShowTutorial(false)
    setScreenTutorialDone('Withdraw')
    if (withdrawalAmount && kycRemainingSteps.kycRemainingStep) {
      showDialog({
        id: screenId,
        status: DIALOG_STATE.FAILURE,
        header: 'accountApi.kycPendingHeader',
        message: 'accountApi.kycPendingMessage',
        note: null,
        buttons: [
          {
            actionText: 'PROCEED',
            action: () => {
              setScreenTutorialDone('Withdraw')
              appNavRef.current.navigate('DrawerKycWrapper')
            },
          },
          {
            actionText: 'CANCEL',
            action: () => {},
            style: { button: styles.CancelKYCButton, text: styles.CancelKYCText },
          },
        ]
      })
      return
    }
    withdrawAmount()
  }

  return (
    <TouchableOpacity style={{ height: '100%', paddingTop: 145 }} onPress={() => {
      setShowTutorial(false)
      setScreenTutorialDone('Withdraw')
    }}>
      <CardView style={styles.WithdrawContainer}>
        <BetterInput
          placeholder={'Amount'}
          descriptiveText={' '}
          maxLength={Math.max(String(withdrawableAmount || '').length, 6)}
          returnKeyType={'done'}
          keyboardType={'number-pad'}
          style={styles.WithdrawInput}
          placeholderStyle={styles.PlaceholderText}
          containerStyle={styles.BetterInputContainer}
          value={withdrawalAmount.replace(/\s/g, '')}
          placeholderY={22}
          isUnderline={false}
          leftIcon={<Text style={styles.RupeePrefixStaticText}>{'\u20B9'}</Text>}
          onChangeText={text => {
            if (/^\d*$/.test(text)) {
              setWithdrawalAmount(text)
            }
          }}
          setValue={setWithdrawalAmount}
          onSubmitEditing={() => {
            Keyboard.dismiss()
          }}
          autoFocus={false}
        />
        <View style={styles.SeparatorView} />
        <TouchableOpacity onPress={onWithdraw} style={styles.WithdrawalButton}>
          <Text style={styles.WithdrawalButtonText}>WITHDRAW</Text>
        </TouchableOpacity>
      </CardView>
      <View style={styles.BottomArrowView}>
        <View style={styles.WithdrawArrowView}>
          <CashierTopArrow />
        </View>
        <View style={styles.BottonArrowTextView}>
          <Text style={styles.ArrowText}>Enter the amount, tap {'\n'} 'Withdraw'</Text>
        </View>
      </View>
    </TouchableOpacity>
  )
}
