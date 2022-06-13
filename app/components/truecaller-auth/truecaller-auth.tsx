import React, { useEffect, useState } from 'react'
import { Text, TouchableOpacity, View } from 'react-native'

import { TruecallerAuthService } from '../../services/truecaller-auth'
import { styles } from './truecaller-auth.styles'
import { SnackbarStatus } from '@constants'
import { useStores } from '@models'
import { observer } from 'mobx-react-lite'
import { Divider } from '../../screens/guest-login-mobile-number/components/divider/divider'
import TrueCallerLogo from './assets/true-caller-logo.svg'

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
  ERROR_TYPE_INVALID_ACCOUNT_STATE = "ERROR_TYPE_INVALID_ACCOUNT_STATE"
}

export const TruecallerAuth: React.FunctionComponent<TruecallerAuthProps> = observer((props) => {
  const { onSubmit = null, initiatedEvent = null, detectedEvent = null, deniedEvent = null, showProfile = false, errorStatus = false } = props
  const [authError, setAuthError] = useState('')
  const [authData, setAuthData] = useState({})
  const store = useStores()
  const { truecallerPopupOccurred, isTrueCallerUsable } = store.AuthStore

  const handleAuthenticate = async (buttonClicked = false) => {
    buttonClicked && initiatedEvent && initiatedEvent()
    const authResp = await TruecallerAuthService.authenticate()
    const { data: userData = {}, error = '' } = authResp

    if (error === TRUECALLER_ERROR_CODES.ERROR_TYPE_NETWORK) {
      store.ToasterStore.showSnackbar({ status: SnackbarStatus.ERROR, error: 'authApi.networkError' })
      store.AuthStore.setIsTrueCallerUsable(true)
      store.AuthStore.updateTruecallerOccurredStatus()
      return
    }

    if (error === TRUECALLER_ERROR_CODES.ERROR_TYPE_INVALID_ACCOUNT_STATE) {
      store.ToasterStore.showSnackbar({ status: SnackbarStatus.ERROR, error: 'accountApi.truecallerNotLoggedInError' })
      store.AuthStore.setIsTrueCallerUsable(true)
      store.AuthStore.updateTruecallerOccurredStatus()
      return
    }

    if (Object.keys(userData).length > 0) {
      store.AuthStore.updateTruecallerOccurredStatus()
      store.AuthStore.setIsTrueCallerUsable(true)
      detectedEvent && detectedEvent()
      setAuthData(userData)
      if (onSubmit) {
        onSubmit(userData)
      }
    } else {
      if (error === TRUECALLER_ERROR_CODES.ERROR_TYPE_USER_DENIED && deniedEvent) {
        store.AuthStore.setIsTrueCallerUsable(true)
        store.AuthStore.updateTruecallerOccurredStatus()
        deniedEvent()
      } else {
        store.AuthStore.setIsTrueCallerUsable(false)
      }
      setAuthError(error)
    }
  }

  useEffect(() => {
    if (!errorStatus && !truecallerPopupOccurred) {
      handleAuthenticate()
    }
  }, [errorStatus])

  return (
    <>
      {
        isTrueCallerUsable
          ? <View>
              <Divider />
              <TouchableOpacity onPress={() => handleAuthenticate(true)} style={styles.ButtonContainer} activeOpacity={0.8}>
                <Text style={styles.ButtonText}>Get started with</Text>
                <TrueCallerLogo width={84} height={16}/>
              </TouchableOpacity>
              {
                showProfile
                  ? Object.keys(authData).map((item, index) =>
                    <View key={`${item} - ${index}`} style={styles.TextContainer}>
                      <Text>{`${item} - ${authData[item]}`}</Text>
                    </View>
                  )
                  : null
              }
              {
                authError && showProfile
                  ? <Text style={styles.ErrorText}>
                    {authError}
                  </Text> : null
              }
            </View>
          : null
      }
    </>
  )

})
