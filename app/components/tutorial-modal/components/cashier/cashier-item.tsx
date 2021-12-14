import React, { useState } from 'react'
import { Text, TouchableOpacity, View } from 'react-native'

import { CashierItemProps } from './cashier-item.props'
import { styles } from './cashier-item.styles'
import CashierBottomArrow from '../../assets/cashier-bottom-arrow.svg'
import { config } from '@config'
import { translate } from '@translate'
import CashierTopArrow from '../../assets/cashier-top-arrow.svg'
import { DIALOG_STATE } from '@constants'
import { useStores } from '@models'

const screenId = 'CashierTutorial'

export const CashierItem: React.FunctionComponent<CashierItemProps> = (props) => {
  const { appNavRef } = props

  const store = useStores()
  const { setScreenTutorialDone, setShowTutorial, setCurrentScreen } = store.AuthStore
  const { kycRemainingSteps: kyc } = store.UserStore
  const { kycRemainingStep = 4 } = kyc

  const onAddCashPress = () => {
    setScreenTutorialDone("Cashier")
    // setCurrentScreen('Add Cash')
    appNavRef.current.navigate('CashierAddCash')
  }
  const openDialog = (header, message, note = '', status = DIALOG_STATE.NONE, buttons = []) => {
    store.ToasterStore.showDialog({ id: screenId, status, header, message, note, buttons })
  }
  const onNavigation = () => {
    setShowTutorial(true)
    setScreenTutorialDone("Cashier")
    appNavRef.current.navigate('DrawerKycWrapper')
  }
  const onWithdrawPress = (isCommission = false) => {
    // setShowTutorial(false)
    if (kycRemainingStep) {
      if (isCommission) {
        setScreenTutorialDone("Cashier")
        appNavRef.current.navigate('CashierCommission', { fetchData: false })
      } else {
        setShowTutorial(true)
        setScreenTutorialDone("Cashier")
        // setCurrentScreen('Withdraw')
        appNavRef.current.navigate('CashierWithdrawFunds', { fetchData: false })
      }
    } else {
      openDialog(
        'accountApi.kycPendingHeader',
        'accountApi.kycPendingMessage',
        null,
        DIALOG_STATE.FAILURE,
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
        ],
      )
    }
  }
  return (
    <TouchableOpacity style={styles.Base} onPress={() => {
      setScreenTutorialDone("Cashier")
      setShowTutorial(false)
    }}>
      <View style={styles.TopArrowView}>
        <View style={styles.TopArrowTextView}>
          <Text style={styles.ArrowText}>Tap on ‘Withdraw’ to easily</Text>
          <Text style={styles.ArrowText}>withdraw your cash balance</Text>
        </View>
        <View style={styles.WithdrawArrowView}>
          <CashierBottomArrow />
        </View>

      </View>
      <View style={styles.TableTopButtons}>
        <TouchableOpacity
          onPress={onAddCashPress}
          activeOpacity={config.BUTTON_ACTIVE_OPACITY}
          style={[styles.Button, styles.LeftButton]}
        >
          <Text style={styles.ButtonText}>{translate('cashier.addCash')}</Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => onWithdrawPress(false)}
          activeOpacity={config.BUTTON_ACTIVE_OPACITY}
          style={[styles.Button, styles.RightButton]}
        >
          <Text style={styles.ButtonText}>{translate('cashier.withdraw')}</Text>
        </TouchableOpacity>
      </View>
      <View style={styles.BottomArrowView}>
        <View style={styles.WithdrawArrowView}>
          <CashierTopArrow />
        </View>
        <View style={styles.BottonArrowTextView}>
          <Text style={styles.ArrowText}>Tap ‘Add Cash’ to easily</Text>
          <Text style={styles.ArrowText}>deposit an amount</Text>
        </View>
      </View>

    </TouchableOpacity>
  )
}
