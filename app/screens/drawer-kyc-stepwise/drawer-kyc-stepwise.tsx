import React, { useEffect, useState } from 'react'
import { observer } from 'mobx-react-lite'
import { useStores } from '@models'
import { ScrollView, View } from 'react-native'
import { styles } from './drawer-kyc-stepwise.styles'
import { LoadProgress, ScreenHeader } from '@components'
import { KycHeader, AddressProof, PanCard, BankAccount } from './components'
import { KycScreenOrder, KycScreenComponentKey, KycDocStatus, BonusReleaseDocType } from './kyc-constants'
import { SnackbarStatus } from '@constants'
import { Device } from '@utils'
import { capitalize } from 'lodash'

const ScreenComponent = {
  [KycScreenComponentKey.PAN]: PanCard,
  [KycScreenComponentKey.ADDRESS]: AddressProof,
  [KycScreenComponentKey.BANK]: BankAccount
}

const screenId = 'DrawerKycStepwise'
interface DrawerKycStepwiseProps {
  route?: any
}

export const DrawerKycStepwise: React.FunctionComponent<DrawerKycStepwiseProps> = observer((props) => {
  const store = useStores()
  const { kycInfo, getProfileDetails, kycRemainingSteps } = store.UserStore

  const { kycType, releaseDocument, isEditable = false } = props?.route?.params || {}
  const [isAbsoluteLoading, setIsAbsoluteLoading] = useState(true)
  const [currentIndex, setCurrentIndex] = useState(kycType ? KycScreenOrder[kycType] : 0)

  useEffect(() => {
    (async () => {
      setIsAbsoluteLoading(true)
      if (kycRemainingSteps?.docDetails?.address?.documentStatus === KycDocStatus.SUCCESS) {
        await getProfileDetails(screenId, ['personal_info', 'address_proof', 'account_detail'])
      }
      setIsAbsoluteLoading(false)
    })()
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
    const key = Object.entries(KycScreenOrder).filter(([_, index]) => index === currentIndex)[0][0]
    const Component = ScreenComponent[key]
    return <Component isSelectedKycType={key === kycType} releaseDocument={releaseDocument} isEditable={isEditable}/>
  }

  const getTitleStatusText = (status) => {
    switch (status) {
      case KycDocStatus.SUCCESS: return 'Verified'
      case KycDocStatus.FAILED: return 'Failed'
      case KycDocStatus.PENDING: return 'Pending'
      default: return 'Pending'
    }
  }

  const getTitleText = () => {
    if (isEditable) {
      return "CHANGE BANK DETAILS"
    } else if (kycType) {
      const { documentStatus } = kycInfo[kycType]
      const status = getTitleStatusText(documentStatus)
      return releaseDocument === BonusReleaseDocType.AADHAR ? capitalize(releaseDocument || kycType) : `${capitalize(releaseDocument || kycType)} - ${status}`
    } else {
      const status = kycRemainingSteps.kycStepStatus === KycDocStatus.KYC_NOT_STARTED ? 'Not started' : getTitleStatusText(kycRemainingSteps.kycStepStatus)
      return `KYC - ${status}`
    }
  }

  return (
    <View style={styles.Container}>
      <ScreenHeader title={getTitleText()} />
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
          <ScrollView contentContainerStyle={[styles.Container, { height: Device.screenHeight - (!kycType ? 220 : 100) }]}>
            {getComponents(currentIndex)}
          </ScrollView>
        </View>
      )}
    </View>
  )
})
