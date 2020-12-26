import * as React from 'react'
import { useCallback, useEffect, useState } from 'react'
import { Alert, View } from 'react-native'
import { styles } from './social-login.styles'
import { Button } from 'react-native-elements'
import { useStores } from '@models'
import { SnackbarDuration, SnackbarStatus } from '../../components/toaster/constants'
import { colors } from '@theme'
import { getFirebaseInstance } from '../../services/firebase-oauth/react-hooks/firebase-config'
import { GoogleSignin } from '@react-native-community/google-signin'
import { LoginManager, AccessToken } from 'react-native-fbsdk'
import { config } from '@config'
import { Device } from '@utils'

import FacebookIcon from './assets/facebook-logo.svg'
import GoogleIcon from './assets/google-logo.svg'

export interface SocialLoginProps {
  onProcess: Function,
  isLoadingFacebook: boolean,
  isLoadingGoogle: boolean,
}

export const SocialLogin: React.FunctionComponent<SocialLoginProps> = (props) => {
  const rootStore = useStores()
  const [isLoadingFacebook, setIsLoadingFacebook] = useState(false)
  const [isLoadingGoogle, setIsLoadingGoogle] = useState(false)
  const { addSnackbar } = rootStore.ToasterStore

  const getUserInfo = async () => {
    return new Promise((resolve, reject) => {
      const unsubscribe = getFirebaseInstance().auth().onAuthStateChanged(async firebaseUser => {
        unsubscribe()
        if (firebaseUser) {
          const idToken = await firebaseUser.getIdToken()
          resolve({ idToken, firebaseUser })
        } else {
          reject(new Error('User not found'))
        }
      })
    })
  }

  const signInWithFacebook = useCallback(async () => {

    if (Device.isExpo) return Alert.alert('Social login only works in bare build')

    try {
      setIsLoadingFacebook(true)
      const { isCancelled } = await LoginManager.logInWithPermissions(['public_profile', 'email'])
      if (isCancelled) throw new Error('User authentication failed')
      const { accessToken } = await AccessToken.getCurrentAccessToken()
      if (!accessToken) throw new Error('User authentication failed')
      const facebookCredential = getFirebaseInstance().auth.FacebookAuthProvider.credential(accessToken)
      await getFirebaseInstance().auth().signInWithCredential(facebookCredential)
      const userInfo: any = await getUserInfo()
      props.onProcess(userInfo.idToken, 'facebook', userInfo.firebaseUser)
    } catch (error) {
      addSnackbar('Social login failed: ', SnackbarStatus.ERROR, true, SnackbarDuration)
      console.error('Error while signin using google', error)
    } finally {
      setIsLoadingFacebook(false)
    }

  }, [])

  const signInWithGoogle = useCallback(async () => {

    if (Device.isExpo) return Alert.alert('Social login only works in bare build')

    try {
      setIsLoadingGoogle(true)
      GoogleSignin.configure({ webClientId: config.GOOGLE_WEB_CLIENT_ID, offlineAccess: true })
      const { idToken } = await GoogleSignin.signIn()
      if (!idToken) throw new Error('User authentication failed')
      const googleCredential = getFirebaseInstance().auth.GoogleAuthProvider.credential(idToken)
      await getFirebaseInstance().auth().signInWithCredential(googleCredential)
      const userInfo: any = await getUserInfo()
      props.onProcess(userInfo.idToken, 'google', userInfo.firebaseUser)
    } catch (error) {
      addSnackbar('Social login failed: ', SnackbarStatus.ERROR, true, SnackbarDuration)
      console.error('Error while signin using google', error)
    } finally {
      setIsLoadingGoogle(false)
    }

  }, [])

  return (
    <View style={styles.LoginButtonContainer}>

      <Button
        title="Facebook"
        type="solid"
        raised={true}
        containerStyle={styles.SocialLoginButtonContainer}
        buttonStyle={styles.SocialLoginButton}
        titleStyle={styles.SocialLoginButtonText}
        onPress={signInWithFacebook}
        disabled={isLoadingFacebook || props.isLoadingFacebook}
        loading={isLoadingFacebook || props.isLoadingFacebook}
        loadingProps={{ color: colors.palette.darkGrey }}
        icon={<View style={styles.SocialLoginButtonIcon}><FacebookIcon /></View>}
      />

      <Button
        title="Google"
        type="solid"
        raised={true}
        containerStyle={styles.SocialLoginButtonContainer}
        buttonStyle={styles.SocialLoginButton}
        titleStyle={styles.SocialLoginButtonText}
        onPress={signInWithGoogle}
        disabled={isLoadingGoogle || props.isLoadingGoogle}
        loading={isLoadingGoogle || props.isLoadingGoogle}
        loadingProps={{ color: colors.palette.darkGrey }}
        icon={<View style={styles.SocialLoginButtonIcon}><GoogleIcon /></View>}
      />

    </View>
  )
}
