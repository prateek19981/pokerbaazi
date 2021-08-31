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
import { KycScreenComponentKey } from '../drawer-kyc-stepwise/kyc-constants'

const screenId = 'DrawerKycWrapper'
interface DrawerKycWrapperProps {
  route?: any
}

export const DrawerKycWrapper: React.FunctionComponent<DrawerKycWrapperProps> = observer((props) => {
  const store = useStores()
  const { releaseDocument, kycType } = props?.route?.params || {}
  const { kycRemainingSteps: kyc, getKycRemainingSteps, getProfileDetails } = store.UserStore
  const { activeMethod = "", kycRemainingStep = 4 } = kyc
  const [isLoading, setLoading] = useState(true)

  useEffect(() => {
    const task = InteractionManager.runAfterInteractions(() => {
      (async () => {
        setLoading(true)
        await getKycRemainingSteps(screenId)
        await getProfileDetails(screenId, ['personal_info'])
        setLoading(false)
      })()
    })
    return () => {
      task.cancel()
    }
  }, [])

  const getKycComponent = () => {
    if (kycType === KycScreenComponentKey.PAN) {
      const route = { params: { releaseDocument, kycType } }
      return <DrawerKycStepwise route={route} />
    } else if (kycRemainingStep === 4) {
      return <CashierVerifyAccount/>
    } else {
      if (activeMethod === 'invoid') {
        return <DrawerKyc/>
      } else if (activeMethod === 'manual') {
        return <DrawerKycPb/>
      } else if (activeMethod === 'invoid-stepwise') {
        const route = { params: { releaseDocument, kycType } }
        return <DrawerKycStepwise route={route} />
      }
      return <DrawerKycPb/>
    }
  }

  return (
    <View style={styles.Container}>
      {isLoading && <ScreenHeader title={'KYC'} />}
      {isLoading && <LoadProgress visible={isLoading}/>}
      {!isLoading && getKycComponent()}
    </View>
  )
})
