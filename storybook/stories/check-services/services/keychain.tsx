import React, { memo, useMemo, useState } from 'react'
import { Alert, Text, TouchableOpacity, ActivityIndicator, View } from 'react-native'
import { Box } from '../components/box'
import { styles } from '../check-services.styles'
import { BetterInput, SwipeModal } from '@components'
import { colors } from '@theme'
import { Keychain } from '../../../../app/services/keychain'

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
          <TouchableOpacity onPress={() => setVisible(true)}>
            <Text>Open</Text>
          </TouchableOpacity>
        }
      />
      <SwipeModal
        isVisible={visible}
        animationOffset={-500}
        onBackdropPress={hide}
        onModalHide={hide}
        showHeader={false}
        containerStyle={{ justifyContent: 'flex-end' }}
      >
        <View
          style={{
            backgroundColor: colors.palette.white,
            height: 500,
            borderTopLeftRadius: 35,
            borderTopRightRadius: 35,
            paddingTop: 10,
          }}
        >
          <BetterInput placeholder={'Username'} value={username} onChangeText={text => setName(text)} />
          <BetterInput placeholder={'Password'} value={password} onChangeText={text => setPassword(text)} />
          <TouchableOpacity
            style={{
              borderRadius: 5,
              height: 50,
              backgroundColor: colors.palette.blue04,
              justifyContent: 'center',
              alignItems: 'center',
              margin: 8,
            }}
            onPress={saveCredential}
          >
            <Text style={{ color: colors.palette.white }}>Save Credential</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={{
              borderRadius: 5,
              height: 50,
              backgroundColor: colors.palette.blue04,
              justifyContent: 'center',
              alignItems: 'center',
              margin: 8,
            }}
            onPress={getCredential}
          >
            <Text style={{ color: colors.palette.white }}>Get Credential</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={{
              borderRadius: 5,
              height: 50,
              backgroundColor: colors.palette.blue04,
              justifyContent: 'center',
              alignItems: 'center',
              margin: 8,
            }}
            onPress={resetCredential}
          >
            <Text style={{ color: colors.palette.white }}>Reset Credential</Text>
          </TouchableOpacity>
        </View>
      </SwipeModal>
    </>
  )
}
