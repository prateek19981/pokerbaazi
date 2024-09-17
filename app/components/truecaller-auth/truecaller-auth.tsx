import React, { useEffect, useRef, useState, useCallback } from 'react'
import { View } from 'react-native'
import { observer } from 'mobx-react-lite'

import { SnackbarStatus } from '@constants'
import { useStores } from '@models'
import { Device, TRACK_EVENTS, trackCustomEventFirebase, trackEventCleverTap } from '@utils'
import { TruecallerAuthService } from '@services'

import { CustomFastText, CustomTouchableOpacity } from '../custom-native-components'
import { CustomDivider } from '../custom-divider'

import TrueCallerLogo from './assets/true-caller-logo.svg'

import { styles } from './truecaller-auth.styles'

interface TruecallerAuthProps {
  onSubmit: (userData: Record<string, string | null | number | undefined>) => Promise<void>
  showProfile?: boolean
  errorStatus?: boolean
}

export enum TRUECALLER_ERROR_CODES {
  ERROR_TYPE_NETWORK = 'ERROR_TYPE_NETWORK',
  ERROR_TYPE_USER_DENIED = 'ERROR_TYPE_USER_DENIED',
  ERROR_TYPE_INVALID_ACCOUNT_STATE = 'ERROR_TYPE_INVALID_ACCOUNT_STATE',
  APP_NOT_INSTALLED_OR_NOT_LOGGED_IN = 'APP_NOT_INSTALLED_OR_NOT_LOGGED_IN'
}

export const TruecallerAuth: React.FunctionComponent<TruecallerAuthProps> = observer((props) => {
  const { onSubmit } = props
  const store = useStores()

  const [isTrueCallerUsable, setTrueCallerUsable] = useState(false)
  const isAuthenticationInProgress = useRef(false)

  const { isSplashVisible } = store.AppStateStore
  const isAppMinimized = store.isAppMinimized

  const handleAuthenticate = useCallback(async (buttonClicked = false): Promise<void> => {
    isAuthenticationInProgress.current = true

    if (buttonClicked) {
      trackEventCleverTap(TRACK_EVENTS.TRUECALLER_INITIATED_BY_USER, store.AuthStore)
    }
    const trueCallerAuthResponse = await TruecallerAuthService.authenticate()

    isAuthenticationInProgress.current = false

    if (trueCallerAuthResponse?.success) {
      onSubmit(trueCallerAuthResponse)

    } else {
      if (trueCallerAuthResponse?.errorCode === TRUECALLER_ERROR_CODES.ERROR_TYPE_NETWORK) {
        buttonClicked && store.ToasterStore.showSnackbar({ status: SnackbarStatus.ERROR, error: 'authApi.networkError' })

      } else if ([TRUECALLER_ERROR_CODES.ERROR_TYPE_INVALID_ACCOUNT_STATE, TRUECALLER_ERROR_CODES.APP_NOT_INSTALLED_OR_NOT_LOGGED_IN].includes(trueCallerAuthResponse?.errorCode)) {
        buttonClicked && store.ToasterStore.showSnackbar({ status: SnackbarStatus.ERROR, error: 'accountApi.truecallerNotLoggedInError' })

      } else if (trueCallerAuthResponse?.errorCode === TRUECALLER_ERROR_CODES.ERROR_TYPE_USER_DENIED) {
        trackCustomEventFirebase(TRACK_EVENTS.TRUECALLER_DENIED, store.AuthStore)
      } else {
        // buttonClicked && store.ToasterStore.showSnackbar({ status: SnackbarStatus.ERROR, error: 'accountApi.somethingWentWrong' })
      }
    }
  }, [onSubmit, store.AuthStore, store.ToasterStore])

  useEffect(() => {
    if (Device.isAndroid && !isSplashVisible && !isAuthenticationInProgress.current && store.AuthStore.autoOpenTrueCallerModal) {
      store.AuthStore.setAutoOpenTrueCallerModal(false)
      handleAuthenticate()
    }
  }, [handleAuthenticate, isSplashVisible, store.AuthStore])

  useEffect(() => {
    (async (): Promise<void> => {
      if (!isAppMinimized) {
        setTrueCallerUsable(Device.isAndroid && await TruecallerAuthService.isSDKUsable())
      }
    })()
  }, [isAppMinimized])

  useEffect(() => {
    if (isTrueCallerUsable) {
      trackEventCleverTap(TRACK_EVENTS.TRUECALLER_DETECTED, store.AuthStore)
    }
  }, [isTrueCallerUsable, store.AuthStore])

  return (
    <>
      {
        isTrueCallerUsable
          ? <View>
            <CustomDivider />
            <CustomTouchableOpacity onPress={() => handleAuthenticate(true)} style={styles.ButtonContainer}>
              <CustomFastText style={styles.ButtonText}>Get started with</CustomFastText>
              <TrueCallerLogo width={84} height={16}/>
            </CustomTouchableOpacity>
          </View>
          : null
      }
    </>
  )

})
