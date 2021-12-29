import * as React from 'react'
import { FunctionComponent, useEffect, useRef, useState } from 'react'
import { Image, Text, TouchableOpacity, View } from 'react-native'
import { observer } from 'mobx-react-lite'

import { styles } from './cashier-transactions.styles'
import { LoadProgress, OtpModal, ScreenHeader, SwipeModal } from '@components'

import { useStores } from '@models'
import { CashierTransactionsTopNavigator } from '../../navigation/cashier-transactions-navigator'
import InviteIcon from './assets/invite.svg'
import { useNavigation } from '@react-navigation/native'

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
  const [showRAFPopup, setShowRAFPopup] = useState(false)

  const rootStore = useStores()
  const { personalInformation, getProfileDetails } = rootStore.UserStore
  const { isOTPDialogOpen, toggleOTPDialog, requestOtp, sendingOTP, otpError } = rootStore.OtpStore

  const {
    revertTransaction,
    isRevertSuccessful,
  } = rootStore.WalletTransactionStore

  const {
    toggleShowCashierRAFPopUp,
    showCashierRAFPopup,
  } = rootStore.WithDrawStore

  const [revertTransId, setRevertTransId] = useState('')
  const revertType = useRef('')

  useEffect(() => {
    if (isOTPDialogOpen[screenId]) {
      setIsDialogOpen(isOTPDialogOpen[screenId])
    }
  }, [isOTPDialogOpen[screenId]])

  useEffect(() => {
    setShowRAFPopup(showCashierRAFPopup)
  }, [showCashierRAFPopup])

  const toggleRAFPopUp = (status: boolean) => {
    toggleShowCashierRAFPopUp(false)
  }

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
        <CashierTransactionsTopNavigator {...props} onRevert={onRevert} />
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
      <CashierRAFPopup visible={showRAFPopup} onClose={toggleRAFPopUp} navigation={useNavigation()} />
    </View>
  )
})

export interface CashierRAFPopupProps {
  visible: boolean
  onClose: any
  navigation: any
}

export const CashierRAFPopup: React.FunctionComponent<CashierRAFPopupProps> = observer((props) => {
  const { visible, onClose, navigation } = props
  const rootStore = useStores()
  const onModalClose = () => {
    onClose(false)
  }
  return (
    <SwipeModal
      isVisible={visible}
      showHeader={false}
      contentContainerStyle={styles.SwipeContentStyle}
      containerStyle={styles.SwipeContainerStyle}
      enableSwipe={true}
      animationDuration={150}
      onModalClosing={onModalClose}
    >
      <View style={styles.ModalContainer}>
        <View style={styles.DragButton} />
        <View style={styles.ContentContainer}>
          <InviteIcon />
          <View style={styles.TextContainer}>
            <Text style={styles.ModalText1}>
              Refer.Reward.Repeat
            </Text>
            <Text style={styles.ModalText2}>Earn up to 1 LAC{'\n'}withdrawable cash{'\n'}per friend!</Text>
          </View>
        </View>
        <TouchableOpacity style={styles.InviteButton} onPress={() => navigation.navigate('Referral')}>
          <Text style={styles.InviteText}>INVITE NOW</Text>
        </TouchableOpacity>
      </View>
    </SwipeModal>
  )
})
