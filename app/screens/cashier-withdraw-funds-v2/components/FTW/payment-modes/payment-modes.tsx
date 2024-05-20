import React, { useState } from 'react'
import { observer } from 'mobx-react-lite'

import { CustomView, CustomText, LinkUpiTile, LinkBankTile, ModalBottomSlides } from '@components'
import { useTheme } from '@theme'

import { makeStyles } from './payment-modes.styles'
import { CashierEditPaymentMode } from '../edit-payment-mode'
import { PaymentStatus } from '../payment-status/payment-status'
import { WithdrawTypeModal, WithdrawTypeModalProps } from '../../withrawal-type'
import { ACCOUNT_STATUS } from '@constants'
import { useStores } from '@models'
import Verified from '../../../../withdraw-payment-mode/assets/verified.svg'
import { TRACK_EVENTS, trackEventCleverTap } from '@utils'

interface PaymentModesProps {
  isVisible: boolean
  onModalHide: FunctionType
  withdrawTypeProps: WithdrawTypeModalProps
  withdrawAmount: FunctionType
}

export const PaymentModes: React.FunctionComponent<PaymentModesProps> = observer((props) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const { isVisible, onModalHide, withdrawTypeProps } = props

  const defaultFormState = { accountNumber: '', ifscNumber: '', upi: '' }
  const [formState, setFormState] = useState(defaultFormState)

  const updateUnsavedChanges = (accDetails: ObjectType) => {
    setFormState({
      ...formState,
      ...accDetails,
    })
  }

  const handleModalHide = () => {
    setActiveSlide(0)
    setLastAttemptStatusData({ status: '', mode: '' })
    onModalHide()
  }
  const store = useStores()
  const { account, personalInformation } = store.UserStore
  const { firstName, lastName } = personalInformation

  const [activeSlide, setActiveSlide] = useState(0)
  const [lastAttemptData, setLastAttemptStatusData] = useState({ status: '', mode: '' })
  const handelSlide = (index: number) => {
    setActiveSlide(index)
  }
  const verifiedUpi = [ACCOUNT_STATUS.SUCCESS, ACCOUNT_STATUS.PENDING].includes(account.upiStatus) ? account.upi : ''

  const renderData = [
    <>
      <CustomText style={styles.Title}>Select Payment Mode</CustomText>
      <LinkUpiTile
        containerStyle={styles.LinkUpiContainer}
        onActionPress={() => {
          trackEventCleverTap(TRACK_EVENTS.WITHDRAW_FTW_LINK_CLICKED, store?.AuthStore, {
            payment_method: 'upi',
          })
          updateUnsavedChanges(defaultFormState)
          handelSlide(2)
        }}
        animated={false}
        UpiIconContainerStyle={styles.UpiIconContainerStyle}
        iconWidth={32}
        isUnderVerification={ACCOUNT_STATUS.PENDING === account.upiStatus}
        RenderContent={
          <>
            <CustomText style={styles.ModeTitle}>{firstName + ' ' + lastName}</CustomText>
            {verifiedUpi && (
              <CustomView style={styles.RowDirection}>
                <CustomText style={styles.ModeSubtitle}>{verifiedUpi} </CustomText>
                <Verified />
              </CustomView>
            )}
          </>
        }
      />
      <CustomView style={styles.Divider} />
      <LinkBankTile
        containerStyle={styles.LinkUpiContainer}
        onActionPress={() => {
          trackEventCleverTap(TRACK_EVENTS.WITHDRAW_FTW_LINK_CLICKED, store?.AuthStore, {
            payment_method: 'bank',
          })
          updateUnsavedChanges(defaultFormState)
          handelSlide(1)
        }}
        BankIconContainerStyle={styles.UpiIconContainerStyle}
        iconWidth={32}
        bankIfscCode={ACCOUNT_STATUS.PENDING === account.bankStatus ? account.ifscCode : ''}
        isUnderVerification={ACCOUNT_STATUS.PENDING === account.bankStatus}
        RenderContent={(
          <>
            <CustomText style={styles.ModeTitle}>{account.bankName}</CustomText>
            <CustomView style={styles.RowDirection}>
              <CustomText style={styles.ModeSubtitle}>{account.accountNumber} </CustomText>
              <Verified />
            </CustomView>
          </>
        )}
      />
    </>,
    <CashierEditPaymentMode
      key={1}
      selectedMode={'bank'}
      formState={formState}
      updateUnsavedChanges={updateUnsavedChanges}
      editing={true}
      handelSlide={handelSlide}
      setLastAttemptStatusData={setLastAttemptStatusData}
    />,
    <CashierEditPaymentMode
      key={2}
      selectedMode={'upi'}
      formState={formState}
      updateUnsavedChanges={updateUnsavedChanges}
      activeSlide={activeSlide}
      editing={true}
      handelSlide={handelSlide}
      setLastAttemptStatusData={setLastAttemptStatusData}
    />,
    <PaymentStatus
      key={3}
      handelSlide={handelSlide}
      setLastAttemptStatusData={setLastAttemptStatusData}
      lastUpdateMode={lastAttemptData.mode}
      paymentModeStatus={lastAttemptData.status}
    />,
    <CustomView key={4} style={styles.WithdrawTypeStyle}>
      <WithdrawTypeModal {...withdrawTypeProps} isOpenedFromFTW />
    </CustomView>,
  ]

  return (
    <ModalBottomSlides
      activeSlide={activeSlide}
      isVisible={isVisible}
      onModalHide={handleModalHide}
      tag={'PaymentModesDialog'}
      renderData={renderData}
    />
  )
})
