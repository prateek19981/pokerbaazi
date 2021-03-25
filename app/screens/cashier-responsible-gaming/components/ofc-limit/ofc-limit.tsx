import React, { FunctionComponent, useCallback, useEffect, useState } from 'react'
import { Keyboard, TouchableOpacity, View, Text, Platform } from 'react-native'
import { BetterInput, CardView, LoadProgress, useToaster } from '@components'
import { styles } from './ofc-limit.styles'
import { useStores } from '@models'
import RNPickerSelect from 'react-native-picker-select'
import { observer } from 'mobx-react-lite'
import { colors } from '@theme'

const DEFAULT_OPTION = { label: 'Max Stakes', value: 'default', color: colors.palette.grey57 }
const ScreenID = 'ResponsibleGaming.OfcLimit'

interface OFCLimitProps {}

export const OFCLimit: FunctionComponent<OFCLimitProps> = observer((props) => {
  const rootStore = useStores()
  const {
    selectedOption,
    updateSelectedOption,
    postOFCLimitData,
    getFilteredOptionsList,
    isLoading
  } = rootStore.ResponsibleGamingStore.tableLimitStore.ofcLimitStore
  const { kycRemainingSteps } = rootStore.UserStore

  useToaster(ScreenID, rootStore.ResponsibleGamingStore.tableLimitStore.ofcLimitStore)
  const ofcLimitOptionList = getFilteredOptionsList(!kycRemainingSteps.kycRemainingStep)
  const items = ofcLimitOptionList.map(({ label, value }, index) => ({ label, value }))

  const onValueChange = useCallback((itemValue, index) => {
    const { label, value } = items?.[index - 1] || {}
    label && updateSelectedOption(ScreenID, { label, value })
  }, [])

  const onSetLimit = () => { postOFCLimitData(ScreenID) }

  return (
    <>
      {isLoading && (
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
          value={selectedOption.value}
          onValueChange={onValueChange}
          items={items}
          useNativeAndroidPickerStyle={false}
          touchableWrapperProps={{
            style: Platform.OS === 'ios' ? {} : styles.BottomBorder
          }}
        />
        <TouchableOpacity onPress={onSetLimit} style={styles.Button}>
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
