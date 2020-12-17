import * as React from 'react'
import { BaseProvider } from '../../components/base-providers'
import { useNavigation } from '@react-navigation/native'

export interface GuestRegisterProviderProps {
}

export const GuestRegisterProvider: React.FunctionComponent<GuestRegisterProviderProps> = (props) => {
  const navigation = useNavigation()

  // This is called when we click on providers button
  const signUp = async (firebaseToken: string, provider: 'google' | 'facebook', user) => {
    navigation.navigate('GuestRegisterMoreDetails', {
      provider,
      firebaseToken,
      phoneNumber: user.phoneNumber,
      email: user.email,
    })
  }

  return (
    <BaseProvider onProcess={signUp} />
  )
}
