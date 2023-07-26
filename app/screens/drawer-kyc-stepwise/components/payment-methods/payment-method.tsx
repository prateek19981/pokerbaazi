import React, { useState } from 'react'
import { styles } from './payment-method.styles'
import { BankAccount } from '../bank-account'
import { UpiMethod } from '../upi-method/upi-method'
import { CustomScrollView } from '@components'
interface PaymentMethodProps {
    isSelectedKycType?: boolean
    releaseDocument?: string
    isEditable?: boolean
  }

export const PaymentMethods = (props: PaymentMethodProps) => {
  const [selected, setSelected] = useState('')
  // const store = useStores()
  // const { kycConfig } = store.AppStaticConfigStore

  // pick note from kyc config eventually
  const note = 'It is mandatory to provide UPI or Bank\ndetails for KYC completion'
  return (
    <CustomScrollView style={styles.container}>
      {/* <CustomView style={styles.NoteContainer}>
        <CustomImage height={25} width={25} source={require('../../assets/info-icon.webp')}/>
        <CustomText style={styles.NoteText}>{note}</CustomText>
      </CustomView> */}
      <UpiMethod {...props} selected={selected} onCollapse={setSelected}/>
      <BankAccount {...props} selected={selected} onCollapse={setSelected}/>
    </CustomScrollView>
  )
}
