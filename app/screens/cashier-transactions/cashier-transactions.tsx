import * as React from 'react'
import { useEffect, useRef, useState } from 'react'
import { View } from 'react-native'
import { observer } from 'mobx-react-lite'

import { styles } from './cashier-transactions.styles'
import { LoadProgress, OtpModal, ScreenHeader } from '@components'

import { useStores } from '@models'
import { CashierTransactionsTopNavigator } from '../../navigation/cashier-transactions-navigator'

const screenId = 'MyTransaction'

export interface CashierTransactionsProps {
  route: {
    params: {
      tab?: string
    }
  }
}

export const CashierTransactions: React.FunctionComponent<CashierTransactionsProps> = observer((props) => {
  const [isDialogOpen, setIsDialogOpen] = useState(false)

  const rootStore = useStores()
  const { personalInformation, getProfileDetails } = rootStore.UserStore
  const { isOTPDialogOpen, toggleOTPDialog, requestOtp, sendingOTP, otpError } = rootStore.OtpStore

  const {
    revertTransaction,
    isRevertSuccessful,
  } = rootStore.WalletTransactionStore

  const [revertTransId, setRevertTransId] = useState('')
  const revertType = useRef('')

  useEffect(() => {
    if (isOTPDialogOpen[screenId]) {
      setIsDialogOpen(isOTPDialogOpen[screenId])
    }
  }, [isOTPDialogOpen[screenId]])

  useEffect(() => {
    getProfileDetails('PersonalInfo', ['personal_info'])
  }, [])

  const otpRequest = () => {
    const payload = { 'send_for': 'revert-withdraw' }
    requestOtp(screenId, payload)
  }

  const onRevert = (transId, type = 'cash') => {
    revertType.current = type
    setRevertTransId(transId)
    otpRequest()
  }

  const onOTPSubmit = (otp) => {
    revertTransaction(screenId, revertTransId, revertType.current, otp, () => {
      toggleOTPDialog(screenId, false)
      setIsDialogOpen(false)
    })
  }

  const onCloseHandler = () => {
    toggleOTPDialog(screenId, false)
    setIsDialogOpen(false)
  }

  return (
    <View style={styles.Container}>
      <ScreenHeader title={'My Transactions'} />
      {(sendingOTP || isRevertSuccessful) && (
        <View style={styles.LoaderContainer}>
          <LoadProgress visible={true} />
        </View>
      )}
      <View style={styles.NavigationContainer}>
        <CashierTransactionsTopNavigator {...props} onRevert={onRevert}/>
      </View>
      <OtpModal
        enabled={isDialogOpen}
        phoneNo={String(personalInformation.mobile)}
        email={personalInformation.email}
        onOTPSubmit={onOTPSubmit}
        onResend={otpRequest}
        onClose={onCloseHandler}
        isIncorrectOtp={otpError}
      />
    </View>
  )
})
