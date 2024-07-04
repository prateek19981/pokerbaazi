import React, { useEffect } from 'react'
import { useStores } from '@models'
import { useTheme } from '@theme'
import { makeStyles } from './pan-details.styles'
import { images } from '@utils'
import { CustomImage, CustomText, CustomView } from '@components'
import { observer } from 'mobx-react-lite'
import { CameraPermissionDialog } from '../camera-permission-dialog/camera-permission-dialog'
import { getImage } from '@assets'

interface PanDetailsProps {}
export const PanDetails: React.FunctionComponent<PanDetailsProps> = observer(() => {
  const store = useStores()
  const { launchPanFlow, kycFetchingSteps, kycIsUnableToFetch, checkPermissionCamera } = store.UserStore

  const { colors } = useTheme()
  const styles = makeStyles(colors)

  const launchSdkPanFlow = async () => {
    await launchPanFlow()
  }

  const launchSdk = async () => {
    const result = await checkPermissionCamera()
    if (result) {
      launchSdkPanFlow()
    }
  }

  useEffect(() => {
    if (!kycFetchingSteps.steps.length && !kycIsUnableToFetch) {
      launchSdk()
    }
  }, [kycFetchingSteps.steps.length, kycIsUnableToFetch])

  return (
    <>
      <CustomView style={styles.KycLoadingContainer}>
        <CustomImage source={getImage('image_kyc_loading_left')} style={[styles.KycBgStyle, styles.KycLoadingLeftBg]} />
        <CustomImage source={getImage('image_kyc_loading_right')} style={[styles.KycBgStyle, styles.KycLoadingRightBg]} />
        <CustomView style={styles.KycLoadingBody}>
          <CustomView style={styles.IconContainerStyle}>
            <CustomImage source={getImage('image_kyc_documents_icon')} style={styles.BodyIcon} />
          </CustomView>

          <CustomText style={styles.LottieTitle}>PAN Card Verification</CustomText>
        </CustomView>
      </CustomView>
      <CameraPermissionDialog handleSubmit={launchSdk} />
    </>
  )
})
