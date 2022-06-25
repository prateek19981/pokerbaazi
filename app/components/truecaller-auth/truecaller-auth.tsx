import React, { useEffect, useRef, useState } from 'react'
import { Text, View } from 'react-native'
import { observer } from 'mobx-react-lite'

import { SnackbarStatus } from '@constants'
import { useStores } from '@models'
import { Device } from '@utils'
import { TruecallerAuthService } from '@services'

import { CustomTouchableOpacity } from '../custom-touchable-opacity'
import { CustomDivider } from '../custom-divider'

import TrueCallerLogo from './assets/true-caller-logo.svg'

import { styles } from './truecaller-auth.styles'

interface TruecallerAuthProps {
  onSubmit?: (userData: Record<string, string | null | number | undefined>) => void
  initiatedEvent?: () => void,
  detectedEvent?: () => void,
  deniedEvent?: () => void,
  showProfile?: boolean,
  errorStatus: boolean
}

export enum TRUECALLER_ERROR_CODES {
  ERROR_TYPE_NETWORK = "ERROR_TYPE_NETWORK",
  ERROR_TYPE_USER_DENIED = "ERROR_TYPE_USER_DENIED",
  ERROR_TYPE_INVALID_ACCOUNT_STATE = "ERROR_TYPE_INVALID_ACCOUNT_STATE",
  APP_NOT_INSTALLED_OR_NOT_LOGGED_IN = "APP_NOT_INSTALLED_OR_NOT_LOGGED_IN"
}

export const TruecallerAuth: React.FunctionComponent<TruecallerAuthProps> = observer((props) => {
  const { onSubmit = null, initiatedEvent = null, detectedEvent = null, deniedEvent = null, showProfile = false } = props
  const store = useStores()

  const [authError, setAuthError] = useState('')
  const [authData, setAuthData] = useState({})
  const [isTrueCallerUsable, setTrueCallerUsable] = useState(false)
  const isAuthenticationInProgress = useRef(false)

  const { isSplashVisible } = store.AppStateStore
  const isAppMinimized = store.isAppMinimized

  const handleAuthenticate = async (buttonClicked = false) => {
    isAuthenticationInProgress.current = true

    buttonClicked && initiatedEvent?.()
    const authResp = await TruecallerAuthService.authenticate()
    const { data: userData = {}, error = '' } = authResp

    if (userData && Object.keys(userData).length > 0) {
      detectedEvent && detectedEvent()
      setAuthData(userData)
      onSubmit?.(userData)

    } else {
      if (error === TRUECALLER_ERROR_CODES.ERROR_TYPE_USER_DENIED && deniedEvent) {
        deniedEvent()
        if (error === TRUECALLER_ERROR_CODES.ERROR_TYPE_NETWORK) {
          buttonClicked && store.ToasterStore.showSnackbar({ status: SnackbarStatus.ERROR, error: 'authApi.networkError' })

        } else if ([TRUECALLER_ERROR_CODES.ERROR_TYPE_INVALID_ACCOUNT_STATE, TRUECALLER_ERROR_CODES.APP_NOT_INSTALLED_OR_NOT_LOGGED_IN].includes(error)) {
          buttonClicked && store.ToasterStore.showSnackbar({ status: SnackbarStatus.ERROR, error: 'accountApi.truecallerNotLoggedInError' })

        } else if (error === TRUECALLER_ERROR_CODES.ERROR_TYPE_USER_DENIED) {
          deniedEvent?.()
          setAuthError?.(error)
        } else {
          buttonClicked && store.ToasterStore.showSnackbar({ status: SnackbarStatus.ERROR, error: 'accountApi.somethingWentWrong' })
        }
        setAuthError(error)
      }
    }
    isAuthenticationInProgress.current = false
  }

  useEffect(() => {
    if (Device.isAndroid && !isSplashVisible && !isAuthenticationInProgress.current && store.AuthStore.autoOpenTrueCallerModal) {
      store.AuthStore.setAutoOpenTrueCallerModal(false)
      handleAuthenticate()
    }
  }, [isSplashVisible])

  useEffect(() => {
    (async () => {
      if (!isAppMinimized) {
        setTrueCallerUsable(Device.isAndroid && await TruecallerAuthService.isSDKUsable())
      }
    })()
  }, [isAppMinimized])

  return (
    <>
      {
        isTrueCallerUsable
          ? <View>
              <CustomDivider />
              <CustomTouchableOpacity onPress={() => handleAuthenticate(true)} style={styles.ButtonContainer}>
                <Text style={styles.ButtonText}>Get started with</Text>
                <TrueCallerLogo width={84} height={16}/>
              </CustomTouchableOpacity>
              {
                showProfile
                  ? Object.keys(authData).map((item, index) =>
                    <View key={`${item} - ${index}`} style={styles.TextContainer}>
                      <Text>{`${item} - ${authData[item]}`}</Text>
                    </View>
                  )
                  : null
              }
              { authError && showProfile ? <Text style={styles.ErrorText}>{authError}</Text> : null }
            </View>
          : null
      }
    </>
  )

})
