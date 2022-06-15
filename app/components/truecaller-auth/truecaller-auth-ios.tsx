import React, { useEffect } from 'react'
import { Text, View } from 'react-native'
import { observer } from 'mobx-react-lite'

import { Sentry } from '@services'

import { useTruecallerAuthIOS } from '../../services/truecaller-auth/truecaller-auth-ios'
import TrueCallerLogo from './assets/true-caller-logo.svg'

import { CustomDivider } from '../custom-divider'
import { CustomTouchableOpacity } from '../custom-touchable-opacity'

import { styles } from './truecaller-auth.styles'

interface TruecallerAuthProps {
  onSubmit?: (userData: Record<string, string | null | number | undefined>) => void
  initiatedEvent?: () => void,
  detectedEvent?: () => void,
  deniedEvent?: () => void,
  showProfile?: boolean,
  errorStatus: boolean
}

export const TruecallerAuthIOS: React.FunctionComponent<TruecallerAuthProps> = observer((props) => {
  const { onSubmit = null, initiatedEvent = null, detectedEvent = null, showProfile = false } = props
  const [isSDKUsable, authenticate, isUsable, authData, authError] = useTruecallerAuthIOS()

  const handleAuthenticate = async () => {
    if (authData && Object.keys(authData).length > 0) {
      detectedEvent && detectedEvent()
      if (onSubmit) {
        onSubmit(authData)
      }
    }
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
        isUsable
          ? <View>
              <CustomDivider />
              <CustomTouchableOpacity onPress={authenticateSDK} style={styles.ButtonContainer} activeOpacity={0.8}>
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
