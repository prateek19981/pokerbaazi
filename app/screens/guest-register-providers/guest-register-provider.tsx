import * as React from 'react'
import { SocialLogin } from '../../components/social-login/social-login'
import { useNavigation } from '@react-navigation/native'
import { useCallback } from 'react'

export interface GuestRegisterProviderProps {
}

export const GuestRegisterProvider: React.FunctionComponent<GuestRegisterProviderProps> = (props) => {
  const navigation = useNavigation()

  // This is called when we click on providers button
  const signUp = useCallback(async (firebaseToken: string, provider: 'google' | 'facebook', user) => {
    navigation.navigate('GuestRegisterMoreDetails', {
      provider,
      firebaseToken,
      phoneNumber: user.phoneNumber,
      email: user.email,
    })
  }, [])

  return (
    <SocialLogin onProcess={signUp} />
  )
}
