import React, { useEffect, useState } from 'react'
import { observer } from 'mobx-react-lite'
import { useStores } from '@models'
import { InteractionManager, ScrollView, View } from 'react-native'
import { styles } from './drawer-kyc-stepwise.styles'
import { LoadProgress, ScreenHeader } from '@components'
import { KycHeader, AddressProof, PanCard, BankAccount } from './components'
import { KycScreenOrder, KycScreenComponentKey } from './kyc-constants'
import { SnackbarStatus } from '@constants'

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
  const { getKycRemainingSteps, kycInfo, getProfileDetails } = store.UserStore

  const { kycType } = props.route.params || {}
  const [isAbsoluteLoading, setIsAbsoluteLoading] = useState(false)
  const [currentIndex, setCurrentIndex] = useState(kycType ? KycScreenOrder[kycType] : 0)

  useEffect(() => {
    const task = InteractionManager.runAfterInteractions(() => {
      (async () => {
        setIsAbsoluteLoading(true)
        await getKycRemainingSteps(screenId)
        await getProfileDetails(screenId, ['personal_info', 'address_proof', 'account_detail'])
        setIsAbsoluteLoading(false)
      })()
    })
    return () => {
      task.cancel()
    }
  }, [])

  const onChangeHeader = (headerInfo) => {
    const { index } = headerInfo
    if (index === KycScreenOrder.BANK && kycInfo[KycScreenComponentKey.BANK].isDisabled) {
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
              config={kycInfo}
            />
          )}
          <ScrollView contentContainerStyle={styles.Container}>
            {getComponents(currentIndex)}
          </ScrollView>
        </View>
      )}
    </View>
  )
})
