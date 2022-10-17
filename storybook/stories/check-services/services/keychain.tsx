import React, { useState } from 'react'
import { Alert, View } from 'react-native'

import { BetterInput, CustomText, CustomTouchableOpacity, SwipeModal } from '@components'

import { Box } from '../components/box'
import { Keychain } from '../../../../app/services/keychain'

import { styles } from '../check-services.styles'

export const KeychainService = () => {
  const [visible, setVisible] = useState(false)
  const [username, setName] = useState('')
  const [password, setPassword] = useState('')
  const hide = () => setVisible(false)
  const saveCredential = async () => {
    if (!(username && password)) return
    await Keychain.save(username, password)
    Alert.alert('Credentials Saved')
    setPassword('')
  }

  const getCredential = async () => {
    const credentials = await Keychain.get(username)
    if (credentials) {
      Alert.alert(JSON.stringify({ ...credentials, status: 'Credentials loaded!' }))
    } else {
      Alert.alert('No credential Stored')
    }
  }
  const resetCredential = async () => {
    await Keychain.reset(username)
    setName('')
    Alert.alert('Reset Done')
  }
  return (
    <>
      <Box
        title={'KeyChain'}
        headerRight={
          <CustomTouchableOpacity onPress={() => setVisible(true)}>
            <CustomText>Open</CustomText>
          </CustomTouchableOpacity>
        }
      />
      <SwipeModal
        isVisible={visible}
        animationOffset={-500}
        onBackdropPress={hide}
        onModalHide={hide}
        showHeader={false}
        containerStyle={styles.KeyChainModalContainer}
      >
        <View style={styles.KeyChainContainer}>
          <BetterInput placeholder={'Username'} value={username} onChangeText={setName} />
          <BetterInput placeholder={'Password'} value={password} onChangeText={setPassword} />
          <CustomTouchableOpacity style={styles.KeyChainButton} onPress={saveCredential}>
            <CustomText style={styles.KeyChainButtonLabel}>Save Credential</CustomText>
          </CustomTouchableOpacity>
          <CustomTouchableOpacity style={styles.KeyChainButton} onPress={getCredential}>
            <CustomText style={styles.KeyChainButtonLabel}>Get Credential</CustomText>
          </CustomTouchableOpacity>
          <CustomTouchableOpacity style={styles.KeyChainButton} onPress={resetCredential}>
            <CustomText style={styles.KeyChainButtonLabel}>Reset Credential</CustomText>
          </CustomTouchableOpacity>
        </View>
      </SwipeModal>
    </>
  )
}
