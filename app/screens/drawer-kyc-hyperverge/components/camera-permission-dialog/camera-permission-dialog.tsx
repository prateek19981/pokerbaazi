import React, { useEffect, useRef } from 'react'
import { observer } from 'mobx-react-lite'
import { AppState } from 'react-native'

import { CustomText, CustomTouchableOpacity, CustomView, SwipeModal } from '@components'
import { useTheme } from '@theme'

import { makeStyles } from './camera-permission-dialog.styles'
import { useStores } from '@models'
import { KYC_WORKFLOWS } from '@constants'
import { useNavigation } from '@react-navigation/native'
import { check, openSettings, PERMISSIONS, RESULTS } from 'react-native-permissions'
import { Device } from '@baazi-games/rn-utils-device'

interface CameraPermissionDialogProps {
  handleSubmit: FunctionType
}
export const CameraPermissionDialog: React.FunctionComponent<CameraPermissionDialogProps> = observer((props) => {
  const { handleSubmit } = props
  const { colors } = useTheme()
  const styles = makeStyles(colors)
  const store = useStores()
  const { kycActiveWorkflow, updateIsPermissionPopupVisible, isPermissionPopupVisible, reKycStatus, reKycWorkflow } = store.UserStore
  const appState = useRef(AppState.currentState)
  const workFlow = reKycStatus ? reKycWorkflow : kycActiveWorkflow
  const navigation = useNavigation()

  const checkPermissionAndLaunchSdk = async (): Promise<void> => {
    const requiredPermissions = Device.isIOS ? PERMISSIONS.IOS.CAMERA : PERMISSIONS.ANDROID.CAMERA
    const result = await check(requiredPermissions)
    if (result === RESULTS.GRANTED) {
      handleSubmit()
      updateIsPermissionPopupVisible(false)
    }
  }

  useEffect(() => {
    if (isPermissionPopupVisible) {
      const subscription = AppState.addEventListener('change', (nextAppState) => {
        if (appState.current.match(/inactive|background/) && nextAppState === 'active') {
          checkPermissionAndLaunchSdk()
        }
        appState.current = nextAppState
      })
      return (): void => {
        subscription.remove()
      }
    }
  }, [isPermissionPopupVisible])

  const onModalHide = (): void => {
    updateIsPermissionPopupVisible(false)
  }

  const handleOpenSetting = (): void => {
    openSettings()
  }

  const permissionText = Device.isIOS ? 'access' : 'permission'

  const unableToFetchData = {
    [KYC_WORKFLOWS.ADDRESS_OCR]: {
      subTitle: `Camera ${permissionText} is needed to capture photos of your ID. Please allow your camera ${permissionText} in settings.`,
      secondaryText: '',
      disableModalHide: false
    },
    [KYC_WORKFLOWS.PAN_OCR]: {
      subTitle: `Camera ${permissionText} is needed to capture photos of your ID. Please allow your camera ${permissionText} in settings.`,
      secondaryText: 'I’ll do it later',
      disableModalHide: true
    },
    [KYC_WORKFLOWS.SELFIE_CAPTURE]: {
      subTitle: `Camera ${permissionText} is needed to capture photos of your selfie. Please allow your camera ${permissionText} in settings.`,
      secondaryText: '',
      disableModalHide: false
    }
  }

  const renderData = unableToFetchData[workFlow]
  if (!renderData) {
    return null
  }

  return (
    <SwipeModal
      tag={'CameraPermissionDialog'}
      isVisible={isPermissionPopupVisible}
      onBackdropPress={renderData.disableModalHide ? (): void => {} : onModalHide}
      slideDirection={'bottom'}
      onModalHide={renderData.disableModalHide ? (): void => {} : onModalHide}
      animationOffset={0}
      showHeader={false}
      containerStyle={styles.ModalContainer}
      enableSwipe={false}
    >
      <CustomView style={styles.DetailsContainer}>
        <CustomView style={styles.Row}>
          <CustomText style={styles.InfoHeading}>{'Not able to access camera'}</CustomText>
        </CustomView>

        <CustomText style={styles.InfoDetailText}>{renderData.subTitle}</CustomText>

        <CustomView style={styles.Row}>
          {renderData.secondaryText && (
            <CustomTouchableOpacity onPress={() => navigation.goBack()} style={styles.SecondaryButton}>
              <CustomText style={styles.SecondaryButtonText}>{renderData.secondaryText}</CustomText>
            </CustomTouchableOpacity>
          )}
          <CustomTouchableOpacity onPress={handleOpenSetting} style={styles.RetryButton}>
            <CustomText style={styles.RetryButtonText}>Go to settings</CustomText>
          </CustomTouchableOpacity>
        </CustomView>
      </CustomView>
    </SwipeModal>
  )
})
