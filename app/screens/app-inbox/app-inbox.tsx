import React, { useCallback, useEffect, useState } from 'react'
import { CustomView, LoadProgress, ScreenHeader } from '@components'
import { styles } from './app-inbox-styles'
import { AppInboxNavigator } from '../../navigation/app-inbox-navigator'
import { useStores } from '@models'

export const AppInbox = () => {
  const store = useStores()
  const [loading, setLoading] = useState(true)
  const { getAllMessages } = store.AppInboxStore

  const fetchAllMessages = useCallback(async () => {
    await getAllMessages()
    setLoading(false)
  }, [])

  useEffect(() => {
    fetchAllMessages()
  }, [fetchAllMessages])

  if (loading) {
    return (
      <CustomView style={styles.ContainerStyle}>
        <ScreenHeader title={'Notifications'} />
        <LoadProgress visible={true} />
      </CustomView>
    )
  }

  return (
    <CustomView style={styles.ContainerStyle}>
      <ScreenHeader title={'Notifications'} />
      <AppInboxNavigator />
    </CustomView>
  )
}
