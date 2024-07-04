import React, { useRef } from 'react'
import { observer } from 'mobx-react-lite'

import { CustomImage, CustomText, CustomTouchableOpacity, CustomView } from '@components'
import { images, TRACK_EVENTS, trackEventCleverTap } from '@utils'
import { useTheme } from '@theme'

import { makeStyles } from './address-manual-kyc.styles'
import { useStores } from '@models'
import { CameraPermissionDialog } from '../camera-permission-dialog/camera-permission-dialog'
import { getImage } from '@assets'

interface AddressManualKycProps {}

export const AddressManualKyc: React.FunctionComponent<AddressManualKycProps> = observer(() => {
  const { colors } = useTheme()
  const styles = makeStyles(colors)
  const store = useStores()
  const { launchManualFlow, checkPermissionCamera } = store.UserStore
  const lastTriedFlow = useRef(null)

  const launchSdk = async (flow: string) => {
    const result = await checkPermissionCamera()
    lastTriedFlow.current = flow
    if (result) {
      trackEventCleverTap(TRACK_EVENTS.KYC_MANUAL_DOC_CLICKED, store?.AuthStore, {
        doc_type: flow,
      })
      launchManualFlow(flow)
    }
  }
  const handlePermissionLaunchSdk = () => launchSdk(lastTriedFlow.current)

  return (
    <>
      <CustomView style={styles.ManualKycStyle}>
        <CustomText style={styles.ManualKycTitle}>Select Alternative Documents</CustomText>
        <CustomText
          style={styles.ManualKycSubtitle}
        >{`Select any one of the following documents to complete your address verification`}</CustomText>

        <CustomTouchableOpacity onPress={() => launchSdk('dl')} style={styles.OptionRow}>
          <CustomImage source={getImage('image_kyc_dl_icon')} style={styles.ImageStyle} />
          <CustomText style={styles.SlideTitle}>{`Driving License`}</CustomText>
          <CustomImage source={getImage('image_kyc_arrow_down')} style={styles.ArrowIcon} />
        </CustomTouchableOpacity>

        <CustomTouchableOpacity onPress={() => launchSdk('voter')} style={styles.OptionRow}>
          <CustomImage source={getImage('image_kyc_voter_icon')} style={styles.ImageStyle} />
          <CustomText style={styles.SlideTitle}>{`Voter ID`}</CustomText>
          <CustomImage source={getImage('image_kyc_arrow_down')} style={styles.ArrowIcon} />
        </CustomTouchableOpacity>

        <CustomTouchableOpacity onPress={() => launchSdk('passport')} style={styles.OptionRow}>
          <CustomImage source={getImage('image_kyc_passport_icon')} style={styles.ImageStyle} />
          <CustomText style={styles.SlideTitle}>{`Passport`}</CustomText>
          <CustomImage source={getImage('image_kyc_arrow_down')} style={styles.ArrowIcon} />
        </CustomTouchableOpacity>
      </CustomView>
      <CameraPermissionDialog handleSubmit={handlePermissionLaunchSdk} />
    </>
  )
})
