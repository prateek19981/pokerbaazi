import React, { useEffect, useState } from 'react'
import { observer } from 'mobx-react-lite'
import { useStores } from '@models'
import { InteractionManager, ScrollView, Text, TouchableOpacity, View } from 'react-native'
import { styles } from './drawer-kyc-stepwise.styles'
import { LoadProgress, ScreenHeader } from '@components'
import { KycHeader, AddressProof, PanCard, BankAccount } from './components'
import { KycScreenOrder, KycScreenComponentKey, KycStatus } from './kyc-constants'
import { SnackbarStatus } from '@constants'
import { config } from '@config'
import { useNavigation } from '@react-navigation/native'

const ScreenComponent = {
  [KycScreenComponentKey.PAN]: PanCard,
  [KycScreenComponentKey.ADDRESS]: AddressProof,
  [KycScreenComponentKey.BANK]: BankAccount
}

const screenId = 'DrawerKycStepwise'
interface DrawerKycStepwiseProps {
  route: any
}

export const DrawerKycStepwise: React.FunctionComponent<DrawerKycStepwiseProps> = observer((props) => {
  const store = useStores()
  const navigation = useNavigation()

  const { getKycRemainingSteps, getProfileDetails, kycStepwiseHeaderConfig } = store.UserStore

  const { kycType } = props.route.params || {}
  const [isAbsoluteLoading, setIsAbsoluteLoading] = useState(false)
  const [currentIndex, setCurrentIndex] = useState(kycType ? KycScreenOrder[kycType] : 0)

  useEffect(() => {
    const task = InteractionManager.runAfterInteractions(() => {
      (async () => {
        setIsAbsoluteLoading(true)
        const { kycRemainingStep } = await getKycRemainingSteps(screenId)
        if (kycRemainingStep === KycStatus.BANK_AND_PAN_NOT_VERIFIED) await getProfileDetails(screenId, ['address_proof'])
        setIsAbsoluteLoading(false)
      })()
    })
    return () => {
      task.cancel()
    }
  }, [])

  const goToFaq = () => {
    navigation.navigate('BrowserView', { uri: config.STATIC_SCREENS.NEED_HELP, title: 'FAQs' })
  }

  const goToSupport = () => {
    navigation.navigate('BrowserView', { uri: config.STATIC_SCREENS.SUPPORT, title: 'Need Help' })
  }

  const onChangeHeader = (headerInfo) => {
    const { index } = headerInfo
    if (index === KycScreenOrder.BANK && kycStepwiseHeaderConfig[KycScreenComponentKey.BANK].isDisabled) {
      store.ToasterStore.showSnackbar(
        { status: SnackbarStatus.ERROR, error: 'Verify your PAN and Address proof first' },
        { translate: false }
      )
    } else {
      setCurrentIndex(index)
    }
  }

  const getComponents = (currentIndex) => {
    const key = Object.entries(KycScreenOrder).filter(([key, index]) => index === currentIndex)[0][0]
    const Component = ScreenComponent[key]
    return <Component/>
  }

  return (
    <View style={styles.Container}>
      <ScreenHeader title={'KYC - Pending'} />
      {isAbsoluteLoading ? (
        <View style={styles.AbsoluteLoader}>
          <LoadProgress visible={true} />
        </View>
      ) : (
        <View style={styles.Container}>
          {!kycType && (
            <KycHeader
              activeIndex={+currentIndex}
              onPress={onChangeHeader}
              config={kycStepwiseHeaderConfig}
            />
          )}
          <ScrollView contentContainerStyle={styles.Container} keyboardShouldPersistTaps={'handled'}>
            {getComponents(currentIndex)}
            <View style={styles.FaqButtonContainer}>
              <TouchableOpacity onPress={goToFaq} style={styles.Button}>
                <Text style={styles.ButtonText}>View FAQs</Text>
              </TouchableOpacity>
              <TouchableOpacity onPress={goToSupport} style={[styles.Button, styles.LeftSpace]}>
                <Text style={styles.ButtonText}>Need Help ?</Text>
              </TouchableOpacity>
            </View>
          </ScrollView>
        </View>
      )}
    </View>
  )
})
