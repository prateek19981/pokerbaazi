import React, { FunctionComponent, useCallback, useState } from 'react'
import { Text, TouchableOpacity, View } from 'react-native'
import { CardView, LoadProgress, useToaster } from '@components'
import { styles } from './cash-limit.styles'
import { useStores } from '@models'
import RNPickerSelect from 'react-native-picker-select'
import { observer } from 'mobx-react-lite'
import { colors } from '@theme'
import { CustomPicker } from '../../../../components/custom-picker/custom-picker'
import { Device } from '../../../../utils/device'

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

  useToaster(ScreenID, rootStore.ResponsibleGamingStore.tableLimitStore.cashLimitStore)
  const cashLimitOptionList = getFilteredOptionsList(!kycRemainingSteps.kycRemainingStep)

  const items = cashLimitOptionList.map(({ label, value }, index) => ({ label, value }))

  const onValueChange = useCallback((itemValue, index) => {
    const i = Device.isIOS ? index - 1 : index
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
        {Device.isIOS ? (
          <RNPickerSelect
            style={{
              viewContainer: styles.ViewContainer,
              placeholder: styles.PlaceholderText,
              inputAndroid: styles.InputAndroidPicker,
              inputAndroidContainer: styles.InputAndroidContainer,
            }}
            placeholder={DEFAULT_OPTION}
            value={selectedOption.value}
            onValueChange={onValueChange}
            items={items}
            useNativeAndroidPickerStyle={false}
            touchableWrapperProps={{
              style: Device.isIOS ? {} : styles.BottomBorder,
            }}
          />
        ) : (
          <>
            <CustomPicker
              items={items || []}
              prompt={DEFAULT_OPTION.label}
              isVisible={show}
              selectedValue={selectedOption.value}
              onValueChange={(value, itemIndex) => {
                onValueChange(value, itemIndex)
                setShow(false)
              }}
              onBackdropPress={() => setShow(false)}
              showPickerText={true}
              onPress={() => setShow(true)}
              text={selectedOption.label || DEFAULT_OPTION.label}
            />
          </>
        )}

        <TouchableOpacity disabled={isButtonDiabled} onPress={onSetLimit} style={[styles.Button, isButtonDiabled && styles.DisableButton]}>
          <Text style={styles.ButtonText}>SET LIMIT</Text>
        </TouchableOpacity>
        <Text style={styles.FooterText}>
          By clicking SET LIMIT, I confirm the change in my stake preferences and agree to
          <Text style={styles.TermsText}> PokerBaazi’s Terms & Conditions </Text>
          of Responsible Gaming
        </Text>
      </CardView>
    </>
  )
})
