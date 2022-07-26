import React, { FunctionComponent, useCallback, useState } from 'react'
import { Text, View } from 'react-native'
import { observer } from 'mobx-react-lite'

import { CardView, CustomPicker, CustomTouchableOpacity, LoadProgress, PickerText } from '@components'
import { useStores } from '@models'
import { colors, useTheme } from '@theme'
import { Device } from '@utils'

import { makeStyles } from './cash-limit.styles'

const DEFAULT_OPTION = { label: 'Max Stakes', value: 'default', color: colors.palette.grey57 }
const screenId = 'ResponsibleGaming.CashLimit'

interface CashLimitProps {}

export const CashLimit: FunctionComponent<CashLimitProps> = observer(() => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const store = useStores()

  const { kycRemainingSteps } = store.UserStore

  const {
    selectedOption,
    isLoading,
    defaultOption
  } = store.ResponsibleGamingStore.TableLimitStore.CashLimitStore


  const { depositLevel } = store.ResponsibleGamingStore.DepositLimitStore

  const [show, setShow] = useState(false)

  const cashLimitOptionList = store.ResponsibleGamingStore.TableLimitStore.CashLimitStore.getFilteredOptionsList(!kycRemainingSteps.kycRemainingStep)

  const items = cashLimitOptionList.map(({ label, value }) => ({ label, value }))
  const onValueChange = useCallback((itemValue, index) => {
    const { label, value } = items?.[index] || {}
    label && store.ResponsibleGamingStore.TableLimitStore.CashLimitStore.updateSelectedOption(screenId, { label, value })
  }, [])

  const onSetLimit = () => {
    store.ResponsibleGamingStore.TableLimitStore.CashLimitStore.postCashLimitData(screenId,depositLevel)
  }

  const isButtonDisabled = defaultOption.value === selectedOption.value

  return (
    <View style={styles.Container}>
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
          <CustomTouchableOpacity disabled={isButtonDisabled} onPress={onSetLimit} style={[styles.Button, isButtonDisabled && styles.DisableButton]}>
            <Text style={styles.ButtonText}>SET LIMIT</Text>
          </CustomTouchableOpacity>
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
    </View>
  )
})
