import React, { useEffect } from 'react'
import { Text, TouchableOpacity, View } from 'react-native'

import { styles } from './truecaller-auth.styles'
import { CustomImage } from '@components'
import { images } from '@utils'
import { useStores } from '@models'
import { observer } from 'mobx-react-lite'
import { useTruecallerAuthIOS } from '../../services/truecaller-auth/truecaller-auth-ios'
import { Sentry } from '@services'

interface TruecallerAuthProps {
  onSubmit?: (userData: Record<string, string | null | number | undefined>) => void
  initiatedEvent?: () => void,
  detectedEvent?: () => void,
  deniedEvent?: () => void,
  showProfile?: boolean,
  errorStatus: boolean
}

export const TruecallerAuthIOS: React.FunctionComponent<TruecallerAuthProps> = observer((props) => {
  const { onSubmit = null, initiatedEvent = null, detectedEvent = null, deniedEvent = null, showProfile = false, errorStatus= false } = props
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
    if(typeof(isSDKUsable) === 'function') {
      isSDKUsable()
    }
  }, [])

  useEffect(() => {
      if(authData){
          handleAuthenticate()
      }
  }, [authData])

  useEffect(() => {
    if(authError) {
      Sentry.log(`truecaller-ios-error-${JSON.stringify(authError)}`)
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
              <View style={styles.DividerContainer}>
                <View style={styles.DividerLine} />
                <View style={styles.OrTextContainer}>
                    <Text style={styles.DividerText}>
                    OR
                    </Text>
                </View>
                <View style={styles.DividerLine} />
            </View>
            <TouchableOpacity onPress={authenticateSDK} style={styles.ButtonContainer} activeOpacity={0.8}>
              <CustomImage source={images['truecaller_button_icon']} style={{ height: 22, width: 215 }} />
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
          </View> : null
      }
    </>
  )

})
