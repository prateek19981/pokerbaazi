import * as React from 'react'
import { InteractionManager, View } from 'react-native'
import { observer } from 'mobx-react-lite'
import { useEffect, useState } from 'react'
import { LoadProgress, ScreenHeader } from '@components'
import { useStores } from '@models'
import { CashierVerifyAccount } from '../cashier-verify-account/cashier-verify-account'
import { DrawerKyc } from '../drawer-kyc/drawer-kyc'
import { DrawerKycPb } from '../drawer-kyc-pb/drawer-kyc-pb'
import { DrawerKycStepwise } from '../drawer-kyc-stepwise/drawer-kyc-stepwise'
import { styles } from './drawer-kyc-wrapper.styles'
import { BonusReleaseDocType, KycDocStatus, KycScreenComponentKey } from '../drawer-kyc-stepwise/kyc-constants'
import { BrowserView } from '../browser-view/browser-view'
import { config } from '@config'
import { useNavigation } from '@react-navigation/native'
import { SNACKBAR_STATUS } from '@constants'

const screenId = 'DrawerKycWrapper'
interface DrawerKycWrapperProps {
  route?: any
}

export const DrawerKycWrapper: React.FunctionComponent<DrawerKycWrapperProps> = observer((props) => {
  const store = useStores()
  const navigation = useNavigation()
  const { releaseDocument, aadharDigilockerUrl } = props?.route?.params || {}
  const { kycRemainingSteps: kyc, getKycRemainingSteps, getProfileDetails } = store.UserStore
  const { showSnackbar } = store.ToasterStore
  const { activeMethod = "", kycRemainingStep = 4 } = kyc
  const [isLoading, setLoading] = useState(true)

  useEffect(() => {
    const task = InteractionManager.runAfterInteractions(() => {
      (async () => {
        if (!aadharDigilockerUrl) {
          setLoading(true)
          await getKycRemainingSteps(screenId)
          await getProfileDetails(screenId, ['personal_info'])
        }
        setLoading(false)
      })()
    })
    return () => {
      task.cancel()
    }
  }, [])

  const getKycType = () => {
    switch (releaseDocument) {
      case BonusReleaseDocType.PAN: return {
        kycType: KycScreenComponentKey.PAN
      }
      case BonusReleaseDocType.AADHAR:
      case BonusReleaseDocType.DRIVER_LICENCE:
      case BonusReleaseDocType.VOTER_ID:
        return {
          kycType: KycScreenComponentKey.ADDRESS
        }
      case BonusReleaseDocType.BANK:
        return {
          kycType: KycScreenComponentKey.BANK
        }
      default: return {
        kycType: ''
      }
    }
  }

  const emailIndependentDoc = [BonusReleaseDocType.AADHAR] // can be added BonusReleaseDocType in this array in case of by pass the email

  const getKycComponent = () => {
    const { kycType } = getKycType()
    if (emailIndependentDoc.includes(releaseDocument)) {
      const route = { params: { releaseDocument, kycType } }
      return <DrawerKycStepwise route={route} />
    } else if (kycRemainingStep === 4) {
      return <CashierVerifyAccount/>
    } else {
      if (activeMethod === 'invoid-stepwise' || kycType) {
        const route = { params: { releaseDocument, kycType } }
        return <DrawerKycStepwise route={route} />
      } else if (activeMethod === 'invoid') {
        return <DrawerKyc/>
      }
      return <DrawerKycPb/>
    }
  }

  const onDigiLockerWebViewStateChange = async (webViewState) => {
    const { url: currentWebViewUrl } = webViewState
    if ((currentWebViewUrl || '').includes(config.AADHAAR_RETURN_URL)) {
      setLoading(true)
      const kyc = await getKycRemainingSteps(screenId)
      const status = kyc?.docDetails?.address?.documentStatus
      if (status === KycDocStatus.SUCCESS) {
        navigation.navigate('PanVerifySuccessBonus')
      } else {
        showSnackbar({ id: screenId, status: SNACKBAR_STATUS.ERROR, error: 'accountApi.aadharVerificationFail' })
        navigation.goBack()
      }
      setLoading(false)
    }
  }

  if (aadharDigilockerUrl) {
    const route = {
      params: {
        uri: aadharDigilockerUrl,
        title: 'DigiLocker',
        onNavigationStateChange: onDigiLockerWebViewStateChange
      }
    }
    return (
      <View style={styles.Container}>
        {isLoading && (
          <View style={styles.LoaderContainer}>
            <LoadProgress visible={isLoading}/>
          </View>
        )}
        <BrowserView route={route}/>
      </View>
    )
  }

  return (
    <View style={styles.Container}>
      {isLoading && <ScreenHeader title={'KYC'} />}
      {isLoading && <LoadProgress visible={isLoading}/>}
      {!isLoading && getKycComponent()}
    </View>
  )
})
