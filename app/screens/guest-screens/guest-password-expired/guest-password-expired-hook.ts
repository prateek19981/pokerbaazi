import { useState } from 'react'
import { useNavigation } from '@react-navigation/native'

import { useStores } from '@models'

export const useUpdateExpiredPassword = (): {
  isLoading: boolean
  submitDetails: (userKey: string, keyType: never, currentPassword: string, newPassword: string) => Promise<void>
} => {
  const [isLoading, setLoading] = useState<boolean>(false)
  const store = useStores()
  const navigation = useNavigation()
  const { updatePassword } = store.AuthStore

  const submitDetails = async (userKey: string, keyType: never, currentPassword: string, newPassword: string): Promise<void> => {
    setLoading(true)
    const apiStatus = await updatePassword({
      userKey,
      pass: currentPassword,
      new_pass: newPassword,
      key_type: keyType
    })
    setLoading(false)
    if (typeof apiStatus === 'boolean') {
      navigation.navigate('GuestResetPasswordSuccess')
    }
  }

  return { isLoading, submitDetails }
}
