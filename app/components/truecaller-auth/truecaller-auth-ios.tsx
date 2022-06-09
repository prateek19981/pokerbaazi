import React, { useEffect } from 'react'
import { Text, TouchableOpacity, View } from 'react-native'

import { styles } from './truecaller-auth.styles'
import { observer } from 'mobx-react-lite'
import { useTruecallerAuthIOS } from '../../services/truecaller-auth/truecaller-auth-ios'
import { Sentry } from '@services'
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

export const TruecallerAuthIOS: React.FunctionComponent<TruecallerAuthProps> = observer((props) => {
  const { onSubmit = null, initiatedEvent = null, detectedEvent = null, deniedEvent = null, showProfile = false, errorStatus = false } = props
  const [isSDKUsable, authenticate, isUsable, isUsableError, authData, authError] = useTruecallerAuthIOS()

  const handleAuthenticate = async () => {
    if (authData && Object.keys(authData).length > 0) {
      detectedEvent && detectedEvent()
      if (onSubmit) {
        onSubmit(authData)
      }
    }
    //  else {
    //   if (error === TRUECALLER_ERROR_CODES.ERROR_TYPE_USER_DENIED && deniedEvent) {
    //     deniedEvent()
    //   }
    //   setAuthError(error)
    // }
  }

  useEffect(() => {
    if (typeof (isSDKUsable) === 'function') {
      isSDKUsable()
    }
  }, [])

  useEffect(() => {
    if (authData) {
      handleAuthenticate()
    }
  }, [authData])

  useEffect(() => {
    if (authError) {
      Sentry.log(`truecaller-ios-error-${authError.toString()}`)
    }
  }, [authError])

  const authenticateSDK = () => {
    initiatedEvent && initiatedEvent()
    authenticate()
  }

  return (
    <>
      {
        !isUsable
          ? <View>
              <Divider />
              <TouchableOpacity onPress={authenticateSDK} style={styles.ButtonContainer} activeOpacity={0.8}>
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
