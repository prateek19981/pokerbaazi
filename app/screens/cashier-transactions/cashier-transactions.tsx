import React, { useEffect, useRef } from 'react'
import { View } from 'react-native'
import { observer } from 'mobx-react-lite'
import { useNavigation } from '@react-navigation/native'

import { LoadProgress, OtpModal, ScreenHeader } from '@components'
import { useStores } from '@models'

import { CashierTransactionsTopNavigator } from '../../navigation/cashier-transactions-navigator'
import { CashierRafModal, TransactionList } from './components'

import { makeStyles } from './cashier-transactions.styles'
import { useTheme } from '@theme'
import { trackCustomEventFirebase, TRACK_EVENTS } from '@utils'

const screenId = 'MyTransaction'

export interface CashierTransactionsProps {
  route: {
    params: {
      tab?: string
      goBackRoute?: string
      goBackRouteParams?: any
    }
  }
}

export const CashierTransactions: React.FunctionComponent<CashierTransactionsProps> = observer((props) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const store = useStores()
  const navigation = useNavigation()

  const { personalInformation } = store.UserStore
  const { isOTPDialogOpen, sendingOTP, otpError } = store.OtpStore
  const { isRevertSuccessful } = store.WalletTransactionStore
  const { showCashierRafModal } = store.WithDrawStore

  const goBackRoute = props.route.params?.goBackRoute
  const goBackRouteParams = props.route.params?.goBackRouteParams

  const revertData = useRef({ type: '', transactionId: '' }).current

  const onRafModalClose = useRef(() => {
    store.WithDrawStore.toggleShowCashierRafModal(false)
  }).current

  const sendOtpRequest = useRef(() => {
    const payload = { 'send_for': 'revert-withdraw' }
    store.OtpStore.requestOtp(screenId, payload)
  }).current

  const onOtpModalClose = useRef(() => {
    store.OtpStore.toggleOTPDialog(screenId, false)
  }).current

  const onRevert = useRef((transId, type = 'cash') => {
    revertData.type = type
    revertData.transactionId = transId
    sendOtpRequest()
  }).current

  const onOtpSubmit = useRef((otp) => {
    trackCustomEventFirebase(TRACK_EVENTS.WITHDRAW_REVERT_REQUESTED, store.AuthStore, {
      clicked_item_text: "REVERT",
      withdraw_transaction_id: revertData.transactionId.toString()
    })
    store.WalletTransactionStore.revertTransaction(screenId, revertData.transactionId, revertData.type, otp)
  }).current

  const onBackButtonPress = () => {
    if (goBackRoute) {
      navigation.navigate(goBackRoute, goBackRouteParams)
    } else {
      navigation.goBack()
    }
  }

  useEffect(() => {
    store.UserStore.getProfileDetails('PersonalInfo', ['personal_info'])
  }, [])

  return (
    <View style={styles.Container}>
      <ScreenHeader title={'My Transactions'} onBackButtonPress={onBackButtonPress}/>
      {(sendingOTP || isRevertSuccessful) && (
        <View style={styles.LoaderContainer}>
          <LoadProgress visible={true} />
        </View>
      )}
      <View style={styles.NavigationContainer}>
        <CashierTransactionsTopNavigator
          {...props}
          onRevert={onRevert}
          ListComponent={TransactionList}
        />
      </View>
      <OtpModal
        enabled={isOTPDialogOpen[screenId]}
        phoneNo={String(personalInformation.mobile)}
        email={personalInformation.email}
        onOTPSubmit={onOtpSubmit}
        onResend={sendOtpRequest}
        onClose={onOtpModalClose}
        isIncorrectOtp={otpError}
      />
      <CashierRafModal
        visible={showCashierRafModal}
        onClose={onRafModalClose}
      />
    </View>
  )
})
