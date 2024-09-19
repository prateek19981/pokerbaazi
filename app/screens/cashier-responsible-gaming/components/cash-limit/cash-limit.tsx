import React, { FunctionComponent, useCallback, useEffect, useState } from 'react'
import { View } from 'react-native'
import { observer } from 'mobx-react-lite'

import { CardView, CustomPicker, CustomText, CustomTouchableOpacity, LoadProgress, PickerText } from '@components'
import { useStores } from '@models'
import { colors, useTheme } from '@theme'
import { Device, openResponsibleGamingTermsAndConditions } from '@utils'

import { makeStyles } from './cash-limit.styles'
import { RESPONSIBLE_GAMING_URL_CONSTANTS } from '@constants'
import { useNavigation } from '@react-navigation/native'

const DEFAULT_OPTION = { label: 'Max Stakes', value: 'default', color: colors.palette.grey57 }
const screenId = 'ResponsibleGaming.CashLimit'

export const CashLimit: FunctionComponent<any> = observer(({ prevRoute }: unknown) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const store = useStores()
  const navigation = useNavigation()
  const { isKycDone } = store.UserStore

  const { selectedOption, isLoading, defaultOption } = store.ResponsibleGamingStore.TableLimitStore.CashLimitStore

  const { depositLevel } = store.ResponsibleGamingStore.DepositLimitStore

  const [show, setShow] = useState(false)

  const cashLimitOptionList = store.ResponsibleGamingStore.TableLimitStore.CashLimitStore.getFilteredOptionsList(isKycDone)

  const items = cashLimitOptionList.map(({ label, value }) => ({ label, value }))
  const onValueChange = useCallback((itemValue, index) => {
    const { label, value } = items?.[index] || {}
    label && store.ResponsibleGamingStore.TableLimitStore.CashLimitStore.updateSelectedOption(screenId, { label, value })
  }, [])

  const onSetLimit = () => {
    store.ResponsibleGamingStore.TableLimitStore.CashLimitStore.postCashLimitData(screenId, depositLevel)
  }

  const isButtonDisabled = defaultOption.value === selectedOption.value
  const goBackToTable = useCallback(() => {
    navigation.navigate({
      name: 'LobbyNavigator',
      merge: true
    })
  }, [navigation])

  return (
    <View style={styles.Container}>
      {isLoading && <LoadProgress visible={true} containerStyle={styles.AbsoluteCenter} />}
      <CardView style={styles.CardView}>
        <PickerText
          text={selectedOption.label || DEFAULT_OPTION.label}
          style={{
            pickerView: styles.InputAndroidContainer,
            pickerText: styles.InputAndroidPicker
          }}
          onPress={() => setShow(true)}
        />
        <View style={styles.CView}>
          <CustomTouchableOpacity
            disabled={isButtonDisabled}
            onPress={prevRoute === 'LobbyNavigator' ? goBackToTable : onSetLimit}
            style={[styles.Button, isButtonDisabled && styles.DisableButton]}
          >
            <CustomText style={styles.ButtonText}>SET LIMIT</CustomText>
          </CustomTouchableOpacity>
          <CustomText style={styles.FooterText}>
            By clicking SET LIMIT, I confirm the change in my stake preferences and agree to
            <CustomText
              style={styles.TermsText}
              onPress={() => openResponsibleGamingTermsAndConditions(RESPONSIBLE_GAMING_URL_CONSTANTS.tableLimit)}
              suppressHighlighting={true}
            >
              {' '}
              PokerBaazi’s Terms & Conditions{' '}
            </CustomText>
            of Responsible Gaming
          </CustomText>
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
          onPress={() => setShow(false)}
          text={selectedOption.label || DEFAULT_OPTION.label}
        />
      </>
    </View>
  )
})
