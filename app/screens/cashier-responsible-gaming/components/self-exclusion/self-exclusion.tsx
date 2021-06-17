import React, { FunctionComponent, useCallback, useEffect, useState } from 'react'
import { Text, TouchableOpacity } from 'react-native'
import { CardView, CustomPicker, DatePicker, PickerText } from '@components'
import { styles } from './self-exclusion.styles'
import { observer } from 'mobx-react-lite'
import { useStores } from '@models'
import moment from 'moment'
import { colors, fonts } from '@theme'
import { Device } from '@utils'

const CUSTOM = 'c'

const DEFAULT_OPTION = { label: 'Duration', value: 'default', color: colors.palette.grey57 }

const dateFormatToShown = (date) => (moment(date).format('DD MMMM YYYY'))
const dateFormatToSave = (date) => (moment(date).format('YYYY-MM-DD'))

interface SelfExclusionProps {}

export const SelfExclusion: FunctionComponent<SelfExclusionProps> = observer(props => {
  const [date, setDate] = useState(new Date())
  const [isDatePicked, setIsDatePicked] = useState(false)
  const [showDatePicker, setShowDatePicker] = useState(false)
  const [show, setShow] = useState(false)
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
    const i = index
    const { label, value } = items?.[i] || {}
    setIsDatePicked(label === CUSTOM)
    label && updateSelectedOption({ label, value })
    Device.isAndroid && setShowDatePicker(value === CUSTOM)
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
    postPokerBreakData('SelfExclusion')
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
      <CardView style={styles.CardView}>
        <PickerText
          text={selectedOption.label || DEFAULT_OPTION.label}
          style={{
            pickerView: styles.InputAndroidContainer,
            pickerText: styles.InputAndroidPicker
          }}
          onPress={() => setShow(true)}/>
        <Text style={styles.DescriptionText}>{valueToBeTexted()}</Text>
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
        By clicking self exclude, I confirm my self-exclusion and agree to
          <Text style={styles.TermsText}> PokerBaazi’s Terms & Conditions </Text>
        of Responsible Gaming
        </Text>
      </CardView>
      <>
        <CustomPicker
          items={items || []}
          done={'Done'}
          prompt={'Select'}
          isVisible={show}
          selectedValue={selectedOption.value}
          onValueChange={(value, itemIndex) => {
            onValueChange(value, itemIndex)
            Device.isAndroid && setShow(false)
          }}
          onBackdropPress={() => setShow(false)}
          showPickerText={true}
          onPress={() => {
            onCloseSelectPicker()
            setShow(false) }}
          text={selectedOption.label}
        />
      </>
    </>
  )
})
