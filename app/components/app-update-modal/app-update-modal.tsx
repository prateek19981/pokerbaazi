import { IAppUpdaterRef, AppUpdater } from '@components'
import { useNavigation } from '@react-navigation/native'
import { Logger } from '@services'
import { useRef, useState, useEffect } from 'react'

export const AppUpdateModal = () => {
  const appUpdaterRef = useRef<IAppUpdaterRef>(null)
  const navigation = useNavigation()
  const [showUpdateModal, setShowUpdateModal] = useState(false)

  const onUpdateLaterPress = async (): Promise<void> => {
    setShowUpdateModal(false)
  }

  const networkError = useRef(async (from = ''): Promise<void> => {
    Logger.info(`Redirecting to Network Error Screen due to ${from}`)
    navigation.navigate('AppLaunchNetworkError')
  }).current

  const checkForUpdates = async (): Promise<boolean> => {
    const appUpdate = (await appUpdaterRef.current?.checkForUpdate()) || {}
    if (appUpdate.networkError) {
      networkError('App Update')
      return true
    }
    if (appUpdate.enabled && !appUpdate?.silentUpdate) {
      // Do nothing as an update is available
      setShowUpdateModal(true)
      return true
    }
    return false
  }

  useEffect(() => {
    checkForUpdates()
  }, [])

  return <AppUpdater type={'modal'} onUpdateLaterPress={onUpdateLaterPress} ref={appUpdaterRef} enabled={showUpdateModal} />
}