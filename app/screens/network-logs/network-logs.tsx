import React, { useRef } from 'react'
import { SafeAreaView, Text } from 'react-native'
import { observer } from 'mobx-react-lite'

import { CustomTouchableOpacity, ReactNativeModal } from '@components'
import { Device } from '@utils'
import { NetworkLogger } from '@services'
import { useStores } from '@models'

import { styles } from './network-logs.styles'

export const NetworkLogs = observer(() => {
  const store = useStores()
  const { showNetworkLogs } = store.DebuggerStore

  const onClosePress = useRef(() => {
    store.DebuggerStore.setShowNetworkLogs(false)
  }).current

  if (Device.isRelease || !showNetworkLogs) {
    return null
  } else {
    return (
      <ReactNativeModal isVisible={showNetworkLogs}>
        <SafeAreaView style={styles.Container}>
          <NetworkLogger />
          <CustomTouchableOpacity style={styles.Button} onPress={onClosePress}>
            <Text style={styles.ButtonLabel}>Close</Text>
          </CustomTouchableOpacity>
        </SafeAreaView>
      </ReactNativeModal>
    )
  }
})
