import { useEffect, useState } from 'react'
import { useStores } from '@models'
import { useNavigation } from '@react-navigation/native'
import { Device } from '@utils'

export const useUpdateExpiredPassword = () => {
  const [isLoading, setLoading] = useState<boolean>(false)
  const store = useStores()
  const navigation = useNavigation()
  const { updatePassword } = store.AuthStore

  const submitDetails = async (userKey, keyType, currentPassword, newPassword) => {
    setLoading(true)
    const apiStatus = await updatePassword({
      "userKey": userKey,
      "pass": currentPassword,
      "new_pass": newPassword,
      "key_type": keyType,
    })
    setLoading(false)
    if (typeof apiStatus === 'boolean') {
      navigation.navigate(Device.isSchool ? 'PokerSchoolGuestResetPasswordSuccess' : 'GuestResetPasswordSuccess')
    }
  }

  return { isLoading, submitDetails }
}
