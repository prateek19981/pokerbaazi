import React, { FunctionComponent, useCallback, useState } from 'react'
import { Text, TouchableOpacity, View } from 'react-native'
import { CardView, CustomPicker, LoadProgress, PickerText } from '@components'
import { styles } from './cash-limit.styles'
import { useStores } from '@models'
import { observer } from 'mobx-react-lite'
import { colors } from '@theme'
import { Device } from '@utils'

const DEFAULT_OPTION = { label: 'Max Stakes', value: 'default', color: colors.palette.grey57 }
const ScreenID = 'ResponsibleGaming.CashLimit'

interface CashLimitProps {}

export const CashLimit: FunctionComponent<CashLimitProps> = observer(props => {
  const rootStore = useStores()
  const { cashLimitStore, isLoading: isGettingLimitData } = rootStore.ResponsibleGamingStore.tableLimitStore
  const {
    selectedOption,
    postCashLimitData,
    updateSelectedOption,
    getFilteredOptionsList,
    isLoading,
    defaultOption
  } = cashLimitStore
  const { kycRemainingSteps } = rootStore.UserStore
  const [show, setShow] = useState(false)

  const cashLimitOptionList = getFilteredOptionsList(!kycRemainingSteps.kycRemainingStep)

  const items = cashLimitOptionList.map(({ label, value }, index) => ({ label, value }))
  const onValueChange = useCallback((itemValue, index) => {
    const i = index
    const { label, value } = items?.[i] || {}
    label && updateSelectedOption(ScreenID, { label, value })
  }, [])

  const onSetLimit = () => {
    postCashLimitData(ScreenID)
  }

  const isButtonDiabled = defaultOption.value === selectedOption.value

  return (
    <>
      {isLoading && (
        <View style={styles.AbsoluteCenter}>
          <LoadProgress visible={true} />
        </View>
      )}
      <CardView style={styles.CardView}>
        <PickerText text={selectedOption.label || DEFAULT_OPTION.label} style={{
          pickerView: styles.InputAndroidContainer,
          pickerText: styles.InputAndroidPicker
        }} onPress={() => setShow(true)}/>
        <View style={styles.CView}>
          <TouchableOpacity disabled={isButtonDiabled} onPress={onSetLimit} style={[styles.Button, isButtonDiabled && styles.DisableButton]}>
            <Text style={styles.ButtonText}>SET LIMIT</Text>
          </TouchableOpacity>
          <Text style={styles.FooterText}>
    By clicking SET LIMIT, I confirm the change in my stake preferences and agree to
            <Text style={styles.TermsText}> PokerBaazi’s Terms & Conditions </Text>
    of Responsible Gaming
          </Text>
        </View>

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
            setShow(false) }}
          text={selectedOption.label || DEFAULT_OPTION.label}
        />
      </>
    </>
  )
})
