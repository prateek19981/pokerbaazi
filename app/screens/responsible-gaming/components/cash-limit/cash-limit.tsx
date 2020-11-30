import React, { FunctionComponent, useCallback, useEffect, useState } from 'react'
import { Keyboard, TouchableOpacity, View, Text } from 'react-native'
import { BetterInput, CardView } from '@components'
import { styles } from './cash-limit.styles'
import { useStores } from '@models'
import RNPickerSelect from 'react-native-picker-select'
import { observer } from 'mobx-react-lite'

const DEFAULT_OPTION = { label: 'Max Stakes', value: 'default' }
const POPUP_STR = {
  title: 'Cooldown',
  info: 'You cannot increase limits as you are in cooldown period, you can resume making changes in 48 hours.',
  button: 'OK'
}

interface CashLimitProps {
  modalRef: any
}

export const CashLimit: FunctionComponent<CashLimitProps> = observer(props => {
  const { modalRef } = props
  const rootStore = useStores()
  const {
    selectedOption,
    postCashLimitData,
    onCancelClick,
    cashLimitOptionList,
    updateSelectedOption,
    isCoolDownPeriod,
  } = rootStore.ResponsibleGamingStore.tableLimitStore.cashLimitStore
  const items = cashLimitOptionList.map(({ label, value }, index) => ({ label, value }))

  const setModalVisible = useCallback((bool) => {
    const setModalVisibility = modalRef.current?.setModalVisibility
    setModalVisibility(bool, POPUP_STR)
  }, [modalRef])

  const onValueChange = useCallback((itemValue, index) => {
    const { label, value } = items?.[index - 1] || {}
    label && updateSelectedOption('cashLimitStore.updateSelectedOption', { label, value })
  }, [])

  const onSetLimit = () => {
    if (isCoolDownPeriod) {
      setModalVisible(true)
      onCancelClick()
    } else {
      postCashLimitData('cashLimitStore.postCashLimitData')
    }
  }

  return (
    <CardView style={styles.CardView}>
      <RNPickerSelect
        style={{ viewContainer: styles.ViewContainer, placeholder: styles.PlaceholderText }}
        placeholder={DEFAULT_OPTION}
        value={selectedOption.value}
        onValueChange={onValueChange}
        items={items}
      />
      <TouchableOpacity onPress={onSetLimit} style={styles.Button}>
        <Text style={styles.ButtonText}>SET LIMIT</Text>
      </TouchableOpacity>
      <Text style={styles.FooterText}>
        By clicking SET LIMIT, I confirm the change in my stake preferences and agree to have read
        <Text style={styles.TermsText}> PokerBaazi’s Terms & Conditions </Text>
        of Responsible Gaming
      </Text>
    </CardView>
  )
})
