import React, { FunctionComponent, useCallback, useEffect, useState } from 'react'
import { Keyboard, TouchableOpacity, View, Text, Platform } from 'react-native'
import RNPickerSelect from 'react-native-picker-select'
import { BetterInput, CardView, DatePicker } from '@components'
import { styles } from './self-exclusion.styles'
import { observer } from 'mobx-react-lite'
import { useStores } from '@models'
import moment from 'moment'
import { useNavigation } from '@react-navigation/native'

const CUSTOM = 'c'
const DEFAULT_OPTION = { label: 'Duration', value: 'default' }

const dateFormat = (date) => (moment(date).format('ll'))

interface SelfExclusionProps {}

export const SelfExclusion: FunctionComponent<SelfExclusionProps> = observer(props => {
  const [date, setDate] = useState(new Date())
  const [isDatePicked, setIsDatePicked] = useState(false)
  const [showDatePicker, setShowDatePicker] = useState(false)
  const rootStore = useStores()
  const {
    pokerBreakOptionList,
    selectedOption,
    updateSelectedOption,
    postPokerBreakData,
    updateCustomDate,
    onCancelClick,
    isSelfExcluded,
    uppdateSelfExclusionStatus
  } = rootStore.ResponsibleGamingStore.pokerBreakStore
  const authDetails = rootStore.AuthDetails
  const items = pokerBreakOptionList.map(({ label, value }, index) => ({ label, value }))

  const onCloseSelectPicker = () => {
    setShowDatePicker(selectedOption.value === CUSTOM)
  }

  useEffect(() => {
    if (isSelfExcluded) {
      uppdateSelfExclusionStatus(false)
      authDetails.logout()
    }
  }, [isSelfExcluded])

  const onValueChange = useCallback((itemValue, index) => {
    const { label, value } = items?.[index - 1] || {}
    setIsDatePicked(label === CUSTOM)
    label && updateSelectedOption({ label, value })
    Platform.OS === 'android' && onCloseSelectPicker()
  }, [])

  useEffect(() => {
    return () => {
      updateSelectedOption(DEFAULT_OPTION)
    }
  }, [])

  const onDatePicked = () => {
    updateCustomDate(dateFormat(date))
    setShowDatePicker(false)
    setIsDatePicked(true)
  }

  const onBackDropOrCancelDatePicker = () => {
    setShowDatePicker(false)
    onCancelClick()
  }

  const onSunmit = () => {
    postPokerBreakData('SelfExclusion')
  }

  const valueToBeShown = { value: isDatePicked ? dateFormat(date) : selectedOption.label }

  return (
    <CardView style={styles.CardView}>
      <RNPickerSelect
        style={{ viewContainer: styles.ViewContainer, placeholder: styles.PlaceholderText, inputAndroid: styles.InputAndroidPicker }}
        placeholder={DEFAULT_OPTION}
        onValueChange={onValueChange}
        items={items}
        onDonePress={onCloseSelectPicker}
        onClose={onCloseSelectPicker}
        useNativeAndroidPickerStyle={false}
        textInputProps={valueToBeShown}
      />
      <Text style={styles.DescriptionText}>You will be restricted from playing till 1st November, 2020</Text>
      <DatePicker
        date={date}
        showPicker={showDatePicker}
        onDateChange={setDate}
        onDone={onDatePicked}
        minDate={new Date()}
        onBackDropOrCancel={onBackDropOrCancelDatePicker}
      />
      <TouchableOpacity onPress={onSunmit} style={styles.Button}>
        <Text style={styles.ButtonText}>SELF EXCLUDE</Text>
      </TouchableOpacity>
      <Text style={styles.FooterText}>
        By clicking self exclude, I confirm my self-exclusion and agree to have read
        <Text style={styles.TermsText}> PokerBaazi’s Terms & Conditions </Text>
        of Responsible Gaming
      </Text>
    </CardView>
  )
})
