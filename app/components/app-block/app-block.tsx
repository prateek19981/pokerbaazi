import React, { useEffect, useRef, useState } from 'react'
import { AppState, Linking, View } from 'react-native'
import { observer } from 'mobx-react-lite'
import { check, PERMISSIONS, request, RESULTS } from 'react-native-permissions'
import { AppLifecycle } from 'react-native-applifecycle'

import { useStores } from '@models'
import { translate } from '@translate'
import { BannedType, Device, Logger } from '@utils'

import { ModalAnimation, SwipeModal } from '@baazi-games/rn-components-swipe-modal'
import { CustomText, CustomTouchableOpacity } from '../custom-native-components'
import OrangeInfoIcon from '../toaster/assets/orange-info-icon.svg'
import { AppBlockModalProps } from './app-block.props'
import { styles } from './app-block.styles'
import Geolocation from '@react-native-community/geolocation'

const LocationBlockedModal = ({ onExit, onOpenSetting, onClose, bannedType, islocationPermissionBlocked }) => (
  <View style={styles.Container}>
    <View style={styles.AlertIconContainer}>
      <OrangeInfoIcon height={76} width={76} />
    </View>
    <View style={styles.AlertInfoContainer}>
      <View style={styles.InfoContainer}>
        <CustomText style={styles.TitleText}>{translate('blockedMessages.locationBlockedTitle')}</CustomText>
        <CustomText style={styles.InfoText}>{translate('blockedMessages.locationRestrictedMessage')}</CustomText>
        <View style={styles.ButtonWrapper}>
          {islocationPermissionBlocked && (
            <CustomTouchableOpacity onPress={onOpenSetting} style={styles.OpenSettingsButton}>
              <CustomText style={styles.OpenSettingsButtonText}>{'Open Settings'}</CustomText>
            </CustomTouchableOpacity>
          )}
          {bannedType === BannedType.PARTIAL
            ? (
              <CustomTouchableOpacity onPress={onClose} style={styles.ButtonContainerSecondary}>
                <CustomText style={styles.ButtonText}>{'Okay'}</CustomText>
              </CustomTouchableOpacity>
            )
            : (
              <CustomTouchableOpacity onPress={onExit} style={styles.ButtonContainerSecondary}>
                <CustomText style={styles.ButtonText}>{'Exit'}</CustomText>
              </CustomTouchableOpacity>
            )}
        </View>
      </View>
    </View>
  </View>
)

const DeviceParamsBlockedModal = ({ onExit }) => (
  <View style={styles.Container}>
    <View style={styles.AlertIconContainer}>
      <OrangeInfoIcon height={76} width={76} />
    </View>
    <View style={styles.AlertInfoContainer}>
      <View style={styles.InfoContainer}>
        <CustomText style={styles.TitleText}>{translate('blockedMessages.deviceParamsBlockedTitle')}</CustomText>
        <CustomText style={styles.InfoText}>{translate('blockedMessages.deviceParamBlockedMessage')}</CustomText>
        <CustomText style={styles.NoteText}>{translate('blockedMessages.deviceParamBlockedSubMessage')}</CustomText>
        <View style={styles.ButtonWrapper}>
          <CustomTouchableOpacity onPress={onExit} style={styles.ButtonContainerSecondary}>
            <CustomText style={styles.ButtonText}>{'Exit'}</CustomText>
          </CustomTouchableOpacity>
        </View>
      </View>
    </View>
  </View>
)

export const AppBlockModal: React.FunctionComponent<AppBlockModalProps> = observer(() => {
  const store = useStores()
  const { isLocationAllowed, isDeviceParamsAllowed, locationPermissionBlocked, bannedType } = store.AuthStore
  const [isVisible, setVisible] = useState(true)

  const isPartialyBanned = bannedType === BannedType.PARTIAL
  const isHardBanned = bannedType === BannedType.HARD

  const appState = useRef(AppState.currentState)

  const onExit = () => {
    store.AuthStore.logout()
  }

  const onClose = () => {
    setVisible(false)
  }

  const onOpenSetting = () => {
    Linking.openSettings()
  }

  const getLatLong = () => {
    Geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords
        store.AuthStore.setLatLongOnTheServer(latitude, longitude)
      },
      (error) => {
        Logger.log(`Location::checkLocationAndGetLatLong - Error getting position: ${error}`)
      },
      { enableHighAccuracy: false, timeout: 10000 }
    )
  }

  useEffect(() => {
    const subscription = AppLifecycle.addEventListener('change', (nextAppState) => {
      if (appState.current.match(/inactive|background/) && nextAppState === 'active') {
        const checkForLocationPermissionAfterForeGround = async () => {
          const permission = Device.isAndroid ? PERMISSIONS.ANDROID.ACCESS_FINE_LOCATION : PERMISSIONS.IOS.LOCATION_WHEN_IN_USE
          const result = await check(permission)
          if (result === RESULTS.GRANTED) {
            getLatLong()
          } else if (result === RESULTS.DENIED) {
            const checkAgain = await request(permission)
            if (checkAgain === RESULTS.GRANTED) {
              getLatLong()
            }
          }
        }
        checkForLocationPermissionAfterForeGround()
      }
      appState.current = nextAppState
    })
    return (): void => {
      subscription.remove()
    }
  }, [])

  if (isDeviceParamsAllowed && !locationPermissionBlocked && !isHardBanned) {
    return null
  }

  return (
    <SwipeModal
      isVisible={(!isLocationAllowed || !isDeviceParamsAllowed || locationPermissionBlocked || isHardBanned) && isVisible}
      inOutAnimation={ModalAnimation.SLIDE}
      onBackdropPress={isPartialyBanned ? onClose : undefined}
      onModalHide={isPartialyBanned ? onClose : onExit}
      showHeader={false}
      animationOffset={-500}
      enableSwipe={false}
      tag={'AppBlock'}
    >
      {!isDeviceParamsAllowed
        ? (
          <DeviceParamsBlockedModal onExit={onExit} />
        )
        : (
          <LocationBlockedModal
            onExit={onExit}
            onOpenSetting={onOpenSetting}
            onClose={onClose}
            bannedType={bannedType}
            islocationPermissionBlocked={locationPermissionBlocked}
          />
        )}
    </SwipeModal>
  )
})
