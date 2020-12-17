import * as React from 'react'
import { useEffect, useState } from 'react'
import { View } from 'react-native'
import FacebookIcon from './assets/facebook-logo.svg'
import GoogleIcon from './assets/google-logo.svg'
import auth from '@react-native-firebase/auth'

import { styles } from './base-provider.styles'
import { Button } from 'react-native-elements'
import { useStores } from '@models'
import { SnackbarDuration, SnackbarStatus } from '../../components/toaster/constants'
import { colors } from '@theme'
import { getFirebaseAuthInstance } from '../../services/firebase-oauth/react-hooks/firebase-config'
import { GoogleSignin } from '@react-native-community/google-signin'
import { LoginManager, AccessToken } from 'react-native-fbsdk'

const BUTTON_ACTIVE_OPACITY = 0.6
const MAX_LENGTH = 10

export interface LoginProviderProps {
  onProcess: Function,
  isLoadingFacebook: boolean,
  isLoadingGoogle: boolean,
}

export const BaseProviderBare: React.FunctionComponent<LoginProviderProps> = (props) => {
  const rootStore = useStores()
  const [isLoadingFacebook, setIsLoadingFacebook] = useState(false)
  const [isLoadingGoogle, setIsLoadingGoogle] = useState(false)
  const { addSnackbar } = rootStore.ToasterStore

  const attachAuthListener = async () => {
    return new Promise((resolve, reject) => {
      const unsubscribe = auth().onAuthStateChanged(async firebaseUser => {
        unsubscribe()
        if (firebaseUser) {
          const idToken = await firebaseUser.getIdToken()
          resolve({ idToken, firebaseUser })
        } else {
          reject(new Error("User not found"))
        }
      })
    })
  }

  const signInWithFacebook = async () => {
    setIsLoadingFacebook(true)
    try {
      // Attempt login with permissions
      const result = await LoginManager.logInWithPermissions(['public_profile', 'email'])

      if (result.isCancelled) {
        setIsLoadingFacebook(false)
        addSnackbar('Authentication failed. Please try again', SnackbarStatus.ERROR, true, SnackbarDuration)
        return
      }

      // Once signed in, get the users AccesToken
      const accessTokenData = await AccessToken.getCurrentAccessToken()

      if (!accessTokenData) {
        setIsLoadingFacebook(false)
        addSnackbar('Authentication failed. Please try again', SnackbarStatus.ERROR, true, SnackbarDuration)
        return
      }

      // Create a Firebase credential with the AccessToken
      const facebookCredential = auth.FacebookAuthProvider.credential(accessTokenData.accessToken)

      // Sign-in the user with the credential
      await auth().signInWithCredential(facebookCredential)

      const response: any = await attachAuthListener()
      setIsLoadingFacebook(false)
      props.onProcess(response.idToken, 'facebook', response.firebaseUser)
    } catch (error) {
      setIsLoadingFacebook(false)
      addSnackbar('Authentication failed. Please try again', SnackbarStatus.ERROR, true, SnackbarDuration)
      console.error('Error while signin using google', error)
    }
  }

  const signInWithGoogle = async () => {
    try {
      setIsLoadingGoogle(true)
      GoogleSignin.configure({
        webClientId: '88513268070-pkfr38v8afr232tr3o1e6m6qhfk3vfbe.apps.googleusercontent.com',
        offlineAccess: true,
      })
      // Get the users ID token
      const { idToken } = await GoogleSignin.signIn()
      // Create a Google credential with the token
      const googleCredential = auth.GoogleAuthProvider.credential(idToken)
      // Sign-in the user with the credential
      await auth().signInWithCredential(googleCredential)
      const response: any = await attachAuthListener()
      setIsLoadingGoogle(false)
      props.onProcess(response.idToken, 'google', response.firebaseUser)
    } catch (error) {
      setIsLoadingGoogle(false)
      addSnackbar('Authentication failed. Please try again', SnackbarStatus.ERROR, true, SnackbarDuration)
      console.error('Error while signin using google', error)
    }
  }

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
        icon={
          <View style={styles.SocialLoginButtonIcon}>
            <FacebookIcon />
          </View>
        }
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
        icon={
          <View style={styles.SocialLoginButtonIcon}>
            <GoogleIcon />
          </View>
        }
      />
    </View>
  )
}
