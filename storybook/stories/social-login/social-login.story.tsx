import React, { useState } from 'react'

import { Story, UseCase } from '../../views'
import { CustomImage, CustomPressable, CustomText } from '@components'
import { AccessToken, GraphRequest, GraphRequestManager, LoginManager } from 'react-native-fbsdk-next'
import { styles } from './social-login.styles'
import { View } from 'react-native'
import { firebase } from '@react-native-firebase/auth'
import { getFirebaseInstance, getFirebaseUser } from '../../../app/services/firebase-oauth/react-hooks/firebase-config'

export const SocialLoginStory = () => {

  const [profilePicUrl, setProfilePicUrl] = useState('')
  const [facebookData, setFacebookData] = useState({ })

  const graphRequestCallback = (error, result) => {
    if (error) {
      console.log('error', JSON.stringify(error, null, 2))
    } else if (result) {
      console.log('result', JSON.stringify(result, null, 2))
      if (result.picture?.data.url) {
        setProfilePicUrl(result?.picture?.data.url)
      }
      setFacebookData(result)
    } else {
      console.log('no result')
    }
  }

  const onCustomFacebookPress = async () => {
    let facebookAccessToken
    try {
      const result = await LoginManager.logInWithPermissions(['public_profile', 'email'])
      console.log('result', JSON.stringify(result, null, 2))
      if (result.isCancelled) {
        throw new Error('User cancelled the login process')
      }

      // Once signed in, get the users AccessToken
      facebookAccessToken = await AccessToken.getCurrentAccessToken()
      console.log('facebookAccessToken', JSON.stringify(facebookAccessToken, null, 2))

      if (!facebookAccessToken) {
        throw new Error('Something went wrong obtaining access token')
      }

      const graphPath = '/me?fields=name,first_name,last_name,birthday,education,gender,hometown,picture.height(512)'
      const infoRequest = new GraphRequest(graphPath, null, graphRequestCallback)
      new GraphRequestManager().addRequest(infoRequest).start()

      // Create a Firebase credential with the AccessToken
      const facebookCredential = firebase.auth.FacebookAuthProvider.credential(facebookAccessToken.accessToken)
      console.log('facebookCredential', JSON.stringify(facebookCredential, null, 2))

      // Sign-in the user with the credential
      const userCredential = await getFirebaseInstance().auth().currentUser.linkWithCredential(facebookCredential)
      console.log('userCredential', JSON.stringify(userCredential, null, 2))

      const user = await getFirebaseUser()
      console.log('user', JSON.stringify(user, null, 2))

    } catch (e) {
      console.log(e)
    }

  }

  return (
    <Story>
      <UseCase text='Facebook Custom Login Button'>
        <View style={styles.Container}>
          <CustomPressable style={styles.CustomFacebookButton} onPress={onCustomFacebookPress}>
            <CustomText style={styles.CustomFacebookText}>Link Facebook</CustomText>
          </CustomPressable>
          {profilePicUrl ? <CustomImage source={{ uri: 'https://graph.facebook.com/10158314623763759/picture?type=large' }} style={styles.ProfilePicStyle} /> : null}
          { facebookData
            ? Object.keys(facebookData).map(key => {
              if (key === 'picture') {
                return null
              }
              return (
                <CustomText style={styles.CustomFacebookKey} key={key}>{`${key}: `}
                  <CustomText style={styles.CustomFacebookValue}>{`${facebookData[key]}`}</CustomText>
                </CustomText>
              )
            })
            : null
          }
        </View>
      </UseCase>
    </Story>
  )
}
