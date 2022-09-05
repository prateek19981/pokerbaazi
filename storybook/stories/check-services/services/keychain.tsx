import React, { useState } from 'react'
import { Alert, View } from 'react-native'

import { BetterInput, CustomText, CustomTouchableOpacity, SwipeModal } from '@components'
import { colors } from '@theme'

import { Box } from '../components/box'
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
          <CustomTouchableOpacity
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
            <CustomText style={{ color: colors.palette.white }}>Save Credential</CustomText>
          </CustomTouchableOpacity>
          <CustomTouchableOpacity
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
            <CustomText style={{ color: colors.palette.white }}>Get Credential</CustomText>
          </CustomTouchableOpacity>
          <CustomTouchableOpacity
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
            <CustomText style={{ color: colors.palette.white }}>Reset Credential</CustomText>
          </CustomTouchableOpacity>
        </View>
      </SwipeModal>
    </>
  )
}
