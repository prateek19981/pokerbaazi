import React, { FunctionComponent, useCallback, useEffect, useState } from 'react'
import { Keyboard, TouchableOpacity, View, Text, Platform } from 'react-native'
import RNPickerSelect from 'react-native-picker-select'
import { BetterInput, CardView, DatePicker, LoadProgress, useToaster } from '@components'
import { styles } from './self-exclusion.styles'
import { observer } from 'mobx-react-lite'
import { useStores } from '@models'
import moment from 'moment'
import { useNavigation } from '@react-navigation/native'
import DateTimePicker from '@react-native-community/datetimepicker'
import { colors } from '@theme'
const CUSTOM = 'c'

const DEFAULT_OPTION = { label: 'Duration', value: 'default', color: colors.palette.grey57 }

const dateFormatToShown = (date) => (moment(date).format('DD MMMM YYYY'))
const dateFormatToSave = (date) => (moment(date).format('YYYY-MM-DD'))
const minDate = +new Date()
const screenId = 'SelfExclusion'

interface SelfExclusionProps {}

export const SelfExclusion: FunctionComponent<SelfExclusionProps> = observer(props => {
  const [date, setDate] = useState(new Date(minDate))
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
    uppdateSelfExclusionStatus,
    isPostPokerBreakDataLoading
  } = rootStore.ResponsibleGamingStore.pokerBreakStore
  const authDetails = rootStore.AuthDetails
  const items = pokerBreakOptionList.map(({ label, value }, index) => ({ label, value }))

  useToaster(screenId, rootStore.ResponsibleGamingStore.pokerBreakStore)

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
    Platform.OS === 'android' && setShowDatePicker(value === CUSTOM)
  }, [items])

  useEffect(() => {
    updateSelectedOption(DEFAULT_OPTION)
  }, [])

  useEffect(() => {
    return () => {
      updateSelectedOption(DEFAULT_OPTION)
    }
  }, [])

  const onDatePicked = () => {
    updateCustomDate(dateFormatToSave(date))
    setShowDatePicker(false)
    setIsDatePicked(true)
  }

  const onBackDropOrCancelDatePicker = () => {
    setShowDatePicker(false)
    updateSelectedOption(DEFAULT_OPTION)
  }

  const onSunmit = () => {
    postPokerBreakData(screenId)
  }

  const valueToBeShown = { value: isDatePicked ? dateFormatToShown(date) : selectedOption.label, style: styles.InputStyle }
  const valueToBeTexted = () => {
    let tillDate = ''
    if (selectedOption.value.includes('-')) {
      const [amount, unit] = selectedOption.label.split(' ')
      tillDate = moment().add(amount, unit).format('YYYY-MM-DD')
    } else if (isDatePicked) {
      tillDate = dateFormatToShown(date)
    }
    return tillDate ? `You will be restricted from playing till ${tillDate}` : ''
  }
  return (
    <>
      {isPostPokerBreakDataLoading && (
        <View style={styles.AbsoluteCenter}>
          <LoadProgress visible={true}/>
        </View>
      )}
      <CardView style={styles.CardView}>
        <RNPickerSelect
          style={{
            viewContainer: styles.ViewContainer,
            placeholder: styles.PlaceholderText,
            inputAndroid: styles.InputAndroidPicker,
            inputAndroidContainer: styles.InputAndroidContainer
          }}
          placeholder={DEFAULT_OPTION}
          onValueChange={onValueChange}
          items={items}
          onDonePress={onCloseSelectPicker}
          onClose={onCloseSelectPicker}
          useNativeAndroidPickerStyle={false}
          textInputProps={valueToBeShown}
          // value={selectedOption.label}
          touchableWrapperProps={{
            style: Platform.OS === 'ios' ? {} : styles.BottomBorder
          }}
        />
        <Text style={styles.DescriptionText}>{valueToBeTexted()}</Text>
        <DatePicker
          date={date}
          showPicker={showDatePicker}
          onDateChange={setDate}
          onDone={onDatePicked}
          minDate={minDate}
          onBackDropOrCancel={onBackDropOrCancelDatePicker}
        />
        <TouchableOpacity onPress={onSunmit} style={styles.Button}>
          <Text style={styles.ButtonText}>SELF EXCLUDE</Text>
        </TouchableOpacity>
        <Text style={styles.FooterText}>
          By clicking self exclude, I confirm my self-exclusion and agree to
          <Text style={styles.TermsText}> PokerBaazi’s Terms & Conditions </Text>
          of Responsible Gaming
        </Text>
      </CardView>
    </>
  )
})
