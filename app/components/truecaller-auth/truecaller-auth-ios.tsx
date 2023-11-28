import React, { useEffect } from 'react'
import { View } from 'react-native'
import { observer } from 'mobx-react-lite'

import { ErrorHandler, useTruecallerAuthIOS } from '@services'

import { CustomText, CustomTouchableOpacity } from '../custom-native-components'
import { CustomDivider } from '../custom-divider'

import TrueCallerLogo from './assets/true-caller-logo.svg'

import { styles } from './truecaller-auth.styles'

interface TruecallerAuthProps {
  onSubmit?: (userData: Record<string, string | null | number | undefined>) => void
  initiatedEvent?: () => void
  detectedEvent?: () => void
  deniedEvent?: () => void
  showProfile?: boolean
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
    if (typeof isSDKUsable === 'function') {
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
      ErrorHandler.log(`truecaller-ios-error-${authError.toString()}`)
    }
  }, [authError])

  const authenticateSDK = () => {
    initiatedEvent && initiatedEvent()
    authenticate()
  }

  return (
    <>
      {isUsable ? (
        <View>
          <CustomDivider />
          <CustomTouchableOpacity onPress={authenticateSDK} style={styles.ButtonContainer} activeOpacity={0.8}>
            <CustomText style={styles.ButtonText}>Get started with</CustomText>
            <TrueCallerLogo width={84} height={16} />
          </CustomTouchableOpacity>
          {showProfile
            ? Object.keys(authData).map((item, index) => (
                <View key={`${item} - ${index}`} style={styles.TextContainer}>
                  <CustomText>{`${item} - ${authData[item]}`}</CustomText>
                </View>
            ))
            : null}
          {authError && showProfile ? <CustomText style={styles.ErrorText}>{authError}</CustomText> : null}
        </View>
      ) : null}
    </>
  )
})
