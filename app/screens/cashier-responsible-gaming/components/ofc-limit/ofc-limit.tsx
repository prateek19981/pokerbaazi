import React, { FunctionComponent, useCallback, useState } from 'react'
import { View } from 'react-native'
import { observer } from 'mobx-react-lite'

import { CardView, CustomPicker, CustomText, CustomTouchableOpacity, LoadProgress, PickerText } from '@components'
import { useStores } from '@models'
import { colors, useTheme } from '@theme'
import { Device, openResponsibleGamingTermsAndConditions } from '@utils'

import { makeStyles } from './ofc-limit.styles'
import { RESPONSIBLE_GAMING_URL_CONSTANTS } from '@constants'

const DEFAULT_OPTION = { label: 'Max Stakes', value: 'default', color: colors.palette.grey57 }
const screenId = 'ResponsibleGaming.OfcLimit'

interface OFCLimitProps {}

export const OFCLimit: FunctionComponent<OFCLimitProps> = observer(() => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const store = useStores()

  const { kycRemainingSteps } = store.UserStore

  const {
    selectedOption,
    isLoading,
    defaultOption
  } = store.ResponsibleGamingStore.TableLimitStore.OfcLimitStore

  const { depositLevel } = store.ResponsibleGamingStore.DepositLimitStore

  const ofcLimitOptionList = store.ResponsibleGamingStore.TableLimitStore.OfcLimitStore.getFilteredOptionsList(!kycRemainingSteps.kycRemainingStep)
  const items = ofcLimitOptionList.map(({ label, value }) => ({ label, value }))
  const isButtonDisabled = defaultOption?.value === selectedOption?.value

  const [show, setShow] = useState(false)

  const onValueChange = useCallback((itemValue, index) => {
    const { label, value } = items?.[index] || {}
    label && store.ResponsibleGamingStore.TableLimitStore.OfcLimitStore.updateSelectedOption(screenId, { label, value })
  }, [])

  const onSetLimit = () => { store.ResponsibleGamingStore.TableLimitStore.OfcLimitStore.postOFCLimitData(screenId, depositLevel) }

  return (
    <View style={styles.Container}>
      {isLoading && (
        <LoadProgress visible={true} containerStyle={styles.AbsoluteCenter}/>
      )}
      <CardView style={styles.CardView}>
        <PickerText
          text={selectedOption?.label || DEFAULT_OPTION.label}
          style={{
            pickerView: styles.InputAndroidContainer,
            pickerText: styles.InputAndroidPicker
          }}
          onPress={() => setShow(true)}/>
        <CustomTouchableOpacity disabled={isButtonDisabled} onPress={onSetLimit} style={[styles.Button, isButtonDisabled && styles.DisableButton]}>
          <CustomText style={styles.ButtonText}>SET LIMIT</CustomText>
        </CustomTouchableOpacity>
        <CustomText style={styles.FooterText}>
          By clicking SET LIMIT, I confirm the change in my stake preferences and agree to
          <CustomText style={styles.TermsText} onPress = {() => openResponsibleGamingTermsAndConditions(RESPONSIBLE_GAMING_URL_CONSTANTS.tableLimit)} suppressHighlighting = {true}> PokerBaazi’s Terms & Conditions </CustomText>
          of Responsible Gaming
        </CustomText>
      </CardView>
      <>
        <CustomPicker
          items={items || []}
          done={'Done'}
          prompt={'Select'}
          isVisible={show}
          selectedValue={selectedOption?.value}
          onValueChange={(value, itemIndex) => {
            onValueChange(value, itemIndex)
            Device.isAndroid && setShow(false)
          }}
          onBackdropPress={() => setShow(false)}
          showPickerText={true}
          onPress={() => {
            setShow(false) }}
          text={selectedOption?.label || DEFAULT_OPTION.label}
        />
      </>
    </View>
  )
})
