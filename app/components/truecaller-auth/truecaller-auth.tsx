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
  isTruecallerUsable: boolean
  errorStatus: boolean
}

export enum TRUECALLER_ERROR_CODES {
  ERROR_TYPE_NETWORK = "ERROR_TYPE_NETWORK",
  ERROR_TYPE_USER_DENIED = "ERROR_TYPE_USER_DENIED",
}

export const TruecallerAuth: React.FunctionComponent<TruecallerAuthProps> = observer((props) => {
  const { onSubmit = null, initiatedEvent = null, detectedEvent = null, deniedEvent = null, showProfile = false, isTruecallerUsable = false, errorStatus = false } = props
  const [authError, setAuthError] = useState('')
  const [authData, setAuthData] = useState({})
  const store = useStores()
  const { updateTruecallerOcurredStatus, truecallerPopupOccured = false } = store.AuthStore

  const handleAuthenticate = async (buttonClicked = false) => {
    buttonClicked && initiatedEvent && initiatedEvent()
    const authResp = await TruecallerAuthService.authenticate()
    const { data: userData = {}, error = '' } = authResp
    if (error === TRUECALLER_ERROR_CODES.ERROR_TYPE_NETWORK) {
      store.ToasterStore.showSnackbar({ status: SnackbarStatus.ERROR, error: 'authApi.networkError' })
    }
    if (error && error !== TRUECALLER_ERROR_CODES.ERROR_TYPE_NETWORK && error !== TRUECALLER_ERROR_CODES.ERROR_TYPE_USER_DENIED) {
      store.ToasterStore.showSnackbar({ status: SnackbarStatus.ERROR, error: 'accountApi.truecallerNotLoggedInError' })
    }
    if (Object.keys(userData).length > 0) {
      detectedEvent && detectedEvent()
      setAuthData(userData)
      if (onSubmit) {
        onSubmit(userData)
      }
    } else {
      if (error === TRUECALLER_ERROR_CODES.ERROR_TYPE_USER_DENIED && deniedEvent) {
        deniedEvent()
      }
      setAuthError(error)
    }
  }

  useEffect(() => {
    if (!errorStatus && !truecallerPopupOccured) {
      handleAuthenticate()
      updateTruecallerOcurredStatus()
    }
  }, [errorStatus])

  return (
    <>
      {
        isTruecallerUsable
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
