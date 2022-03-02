import React, { useEffect, useState } from 'react'
import { View } from 'react-native'
import { observer } from 'mobx-react-lite'
import { capitalize } from 'lodash'

import { useStores } from '@models'
import { LoadProgress, ScreenHeader } from '@components'
import { SnackbarStatus } from '@constants'
import { stringifyArray } from '@utils'

import { KycHeader, AddressProof, PanCard, BankAccount } from './components'
import { KycScreenComponentKey, KycDocStatus, BonusReleaseDocType } from './kyc-constants'

import { makeStyles } from './drawer-kyc-stepwise.styles'
import { useTheme } from '@theme'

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
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const store = useStores()
  const { kycInfo, kycRemainingSteps } = store.UserStore
  const { kycConfig } = store.AppStaticConfigStore

  const { kycType, releaseDocument, isEditable = false } = props?.route?.params || {}
  const [isAbsoluteLoading, setIsAbsoluteLoading] = useState(true)
  const [currentIndex, setCurrentIndex] = useState(kycType ? kycConfig[kycType]?.orderIndex : 0)

  useEffect(() => {
    (async () => {
      setIsAbsoluteLoading(true)
      if (kycRemainingSteps?.docDetails?.address?.documentStatus === KycDocStatus.SUCCESS) {
        await store.UserStore.getProfileDetails(screenId, ['personal_info', 'address_proof', 'account_detail'])
      }
      setIsAbsoluteLoading(false)
    })()
  }, [])

  const onChangeHeader = (headerInfo) => {
    const { index, isDisabled } = headerInfo
    const config : any = Object.values(kycConfig).find((config:any) => (config?.orderIndex === index))
    if (isDisabled) {
      const error = `Verify your ${capitalize(stringifyArray(config?.dependencyDoc))} first`
      store.ToasterStore.showSnackbar({ status: SnackbarStatus.ERROR, error }, { translate: false })
    } else {
      setCurrentIndex(index || 0)
    }
  }

  const getComponents = (currentIndex) => {
    const key = Object.keys(kycConfig).find((key) => kycConfig[key]?.orderIndex === currentIndex)
    const Component = ScreenComponent[key]
    return <Component isSelectedKycType={key === kycType} releaseDocument={releaseDocument} isEditable={isEditable}/>
  }

  const getTitleStatusText = (status) => {
    switch (status) {
      case KycDocStatus.SUCCESS: return 'Verified'
      case KycDocStatus.REJECTED: return 'Failed'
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
            />
          )}
          <View style={styles.Container}>
            {getComponents(currentIndex)}
          </View>
        </View>
      )}
    </View>
  )
})
