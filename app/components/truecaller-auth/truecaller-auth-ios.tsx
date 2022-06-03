import React, { useEffect, useState } from 'react'
import { Text, TouchableOpacity, View } from 'react-native'

import { styles } from './truecaller-auth.styles'
import { CustomImage } from '@components'
import { images } from '@utils'
import { SnackbarStatus } from '@constants'
import { useStores } from '@models'
import { observer } from 'mobx-react-lite'
import { useTruecallerAuthIOS } from '../../services/truecaller-auth/truecaller-auth-ios'
import { Alert } from 'react-native'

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
  const store = useStores()
  const [isSDKUsable, authenticate, isUsable, isUsableError, authData, authError] = useTruecallerAuthIOS()


  const handleAuthenticate = async (buttonClicked = false) => {
    buttonClicked && initiatedEvent && initiatedEvent()
    // if(error === TRUECALLER_ERROR_CODES.ERROR_TYPE_NETWORK) {
    //   store.ToasterStore.showSnackbar({ status: SnackbarStatus.ERROR, error: 'authApi.networkError' })
    // }
    // if(error && error !== TRUECALLER_ERROR_CODES.ERROR_TYPE_NETWORK && error!== TRUECALLER_ERROR_CODES.ERROR_TYPE_USER_DENIED) {
    //   store.ToasterStore.showSnackbar({ status: SnackbarStatus.ERROR, error: 'accountApi.truecallerNotLoggedInError' })
    // }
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
    if(!errorStatus) {
        if(typeof(isSDKUsable) === 'function') {
            isSDKUsable()
        }
    }
  }, [errorStatus])

  // useEffect(() => {
  //     if(isUsable){
  //         authenticate()
  //     }
  // }, [isUsable])

  useEffect(() => {
      if(authData){
          handleAuthenticate(true)
      }
  }, [authData])


  useEffect(() => {
    if(authError || isUsableError) {
      // Alert.alert(' usable error ', JSON.stringify(isUsableError))
    }
  }, [isUsableError])

  useEffect(() => {
    if(authError) {
      // Alert.alert(' auth error ', JSON.stringify(authError))
    }
  }, [authError])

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
            <TouchableOpacity onPress={() => authenticate()} style={styles.ButtonContainer} activeOpacity={0.8}>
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
