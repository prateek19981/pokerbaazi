import { useEffect, useState } from 'react'
import { useStores } from '@models'
import { useNavigation } from '@react-navigation/native'
import { getSignInParams } from '@utils'

export const useResetPassword = () => {
  const [isLoading, setLoading] = useState<boolean>(false)
  const store = useStores()
  const { showSnackbar } = store.ToasterStore
  const navigation = useNavigation()
  const { forgetPassword } = store.AuthStore

  const submitDetails = async (uuid, password, otp) => {
    setLoading(true)
    const signInParams = await getSignInParams()
    const apiStatus = await forgetPassword({
      uuid,
      password,
      otp,
      'fingerprint_id': signInParams.device_fingerprint,
    })
    setLoading(false)
    if (typeof apiStatus === 'boolean') {
      navigation.navigate('GuestResetPasswordSuccess')
    }
  }

  return { isLoading, submitDetails }
}
