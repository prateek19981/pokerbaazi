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
import { LoginManager, AccessToken } from 'react-native-fbsdk-next'
import { config } from '@config'
import { Device } from '@utils'
import firebaseAuth from '@react-native-firebase/auth'

import FacebookIcon from './assets/facebook-logo.svg'
import GoogleIcon from './assets/google-logo.svg'
import { Sentry } from '@services'
import { translate } from '@translate'

export interface SocialLoginProps {
  onProcess: Function,
  isLoadingFacebook?: boolean,
  isLoadingGoogle?: boolean,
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

    if (Device.isExpo) return Alert.alert(translate(`accountApi.socialLoginWorks`))

    try {
      setIsLoadingFacebook(true)
      const { isCancelled } = await LoginManager.logInWithPermissions(['public_profile', 'email'])
      if (isCancelled) throw new Error('User authentication failed')
      const { accessToken } = await AccessToken.getCurrentAccessToken()
      if (!accessToken) throw new Error('User authentication failed')
      const facebookCredential = firebaseAuth.FacebookAuthProvider.credential(accessToken)
      await getFirebaseInstance().auth().signInWithCredential(facebookCredential)
      const userInfo: any = await getUserInfo()
      // Logout from facebook, we are maintaing firebase session
      LoginManager.logOut()
      props.onProcess(userInfo.idToken, 'facebook', userInfo.firebaseUser)
    } catch (error) {
      Sentry.log(`SignIn with facebook: ${error}`)
      if (error?.code === 'auth/account-exists-with-different-credential') {
        addSnackbar('Account already exists with different credentials, please sign in with credentials once and link your account',
          SnackbarStatus.ERROR, true, SnackbarDuration.LONG)
      } else {
        addSnackbar('Oops! Looks like your Social login failed. Try again.',
          SnackbarStatus.ERROR, true, SnackbarDuration.MEDIUM)
        console.error('Error while signin using facebook', error)
      }
    } finally {
      setIsLoadingFacebook(false)
    }

  }, [])

  const signInWithGoogle = useCallback(async () => {

    if (Device.isExpo) return Alert.alert(translate(`accountApi.socialLoginWorks`))

    try {
      setIsLoadingGoogle(true)
      GoogleSignin.configure()
      const { idToken } = await GoogleSignin.signIn()
      if (!idToken) throw new Error('User authentication failed')
      const googleCredential = firebaseAuth.GoogleAuthProvider.credential(idToken)
      await getFirebaseInstance().auth().signInWithCredential(googleCredential)
      const userInfo: any = await getUserInfo()
      // Logout from google, we are maintaing firebase session
      await GoogleSignin.signOut()
      props.onProcess(userInfo.idToken, 'google', userInfo.firebaseUser)
    } catch (error) {
      Sentry.log(`SignIn with google: ${error}`)
      if (error?.code === 'auth/account-exists-with-different-credential') {
        addSnackbar('Account already exists with different credentials, please sign in with credentials once and link your account',
          SnackbarStatus.ERROR, true, SnackbarDuration.LONG)
      } else {
        addSnackbar('Oops! Looks like your Social login failed. Try again.',
          SnackbarStatus.ERROR, true, SnackbarDuration.MEDIUM)
        console.error('Error while signin using google', error)
      }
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
