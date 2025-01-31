import React, { useRef } from 'react'
import { observer } from 'mobx-react-lite'

import { CustomImage, CustomText, CustomTouchableOpacity, CustomView } from '@components'
import { debounce, TRACK_EVENTS, trackEventCleverTap } from '@utils'
import { useTheme } from '@theme'

import { makeStyles } from './address-manual-kyc.styles'
import { useStores } from '@models'
import { CameraPermissionDialog } from '../camera-permission-dialog/camera-permission-dialog'
import { getImage } from '@assets'
import { SnackbarStatus } from '@constants'

export const AddressManualKyc: React.FunctionComponent = observer(() => {
  const { colors } = useTheme()
  const styles = makeStyles(colors)
  const store = useStores()
  const { launchManualFlow, checkPermissionCamera, reKycStatus, reKycDocDetails, kycDocDetails, reKycCount } = store.UserStore
  const { kycConfig } = store.AppStaticConfigStore

  const lastTriedFlow = useRef('')

  const docDetails = reKycStatus ? reKycDocDetails : kycDocDetails

  const launchSdk = async (flow: string): Promise<void> => {
    lastTriedFlow.current = flow
    if (docDetails.address.attemptCount >= kycConfig.maxKycAttemptCount) {
      store.ToasterStore.showSnackbar({ status: SnackbarStatus.ERROR, error: 'kycAttemptExhausted' })
    } else {
      const result = await checkPermissionCamera()
      if (result) {
        trackEventCleverTap(TRACK_EVENTS.KYC_MANUAL_DOC_CLICKED, store?.AuthStore, {
          doc_type: flow,
          kyc_type: reKycStatus ? 'rekyc' : 'new',
          rekyc_count: reKycCount
        })
        launchManualFlow(flow)
      }
    }
  }

  const debounceLaunchSdk = debounce((flow: string) => launchSdk(flow), 500)
  const handlePermissionLaunchSdk = (): void => debounceLaunchSdk(lastTriedFlow.current)

  return (
    <>
      <CustomView style={styles.ManualKycStyle}>
        <CustomText style={styles.ManualKycTitle}>Select Alternative Documents</CustomText>
        <CustomText style={styles.ManualKycSubtitle}>
          {'Select any one of the following documents to complete your address verification'}
        </CustomText>

        <CustomTouchableOpacity onPress={() => debounceLaunchSdk('dl')} style={styles.OptionRow}>
          <CustomImage source={getImage('image_kyc_dl_icon')} style={styles.ImageStyle} />
          <CustomText style={styles.SlideTitle}>{'Driving License'}</CustomText>
          <CustomImage source={getImage('image_kyc_arrow_down')} style={styles.ArrowIcon} />
        </CustomTouchableOpacity>

        <CustomTouchableOpacity onPress={() => debounceLaunchSdk('voter')} style={styles.OptionRow}>
          <CustomImage source={getImage('image_kyc_voter_icon')} style={styles.ImageStyle} />
          <CustomText style={styles.SlideTitle}>{'Voter ID'}</CustomText>
          <CustomImage source={getImage('image_kyc_arrow_down')} style={styles.ArrowIcon} />
        </CustomTouchableOpacity>

        <CustomTouchableOpacity onPress={() => debounceLaunchSdk('passport')} style={styles.OptionRow}>
          <CustomImage source={getImage('image_kyc_passport_icon')} style={styles.ImageStyle} />
          <CustomText style={styles.SlideTitle}>{'Passport'}</CustomText>
          <CustomImage source={getImage('image_kyc_arrow_down')} style={styles.ArrowIcon} />
        </CustomTouchableOpacity>
      </CustomView>
      <CameraPermissionDialog handleSubmit={handlePermissionLaunchSdk} />
    </>
  )
})
