import React, { forwardRef, memo, useImperativeHandle, useRef, useState } from 'react'
import { Alert, Text, TouchableOpacity, View } from 'react-native'

import { config } from '@config'

import { SwipeModal } from '../swipe-modal/swipe-modal'

import { LoginErrorModalProps } from './error-login.props'
import { styles } from './error-login.styles'
import { useNavigation } from '@react-navigation/native'
import { useStores } from '@models'

export const LoginErrorModal = memo(forwardRef((props: LoginErrorModalProps, ref) => {
  const loginErrorModalRef = useRef(null)
  const rootStore = useStores()
  // const navigation = useNavigation()

  const show = useRef(() => {
    loginErrorModalRef.current.show()
  }).current

  const hide = useRef(() => {
    loginErrorModalRef.current.hide()
  }).current

  useImperativeHandle(ref, () => ({ show, hide }))

  return (
    <SwipeModal
      ref={loginErrorModalRef}
      isVisible={false}
      onBackdropPress={hide}
      onModalHide={hide}
      showHeader={false}
      animationOffset={-500}
    >
      <View style={styles.Container}>
        <Text style={styles.ErrorTitle}>Logged Out</Text>
        <Text style={styles.ErrorDetail}>
          You have been logged out from this device since there is an error while creating connection
        </Text>
        <View style={styles.TableTopButtons}>
          <TouchableOpacity
            onPress={() => { rootStore.AuthStore.onLoginError() }}
            activeOpacity={config.BUTTON_ACTIVE_OPACITY}
            style={styles.Button}
          >
            <Text style={styles.ButtonText}>OK</Text>
          </TouchableOpacity>
        </View>
      </View>

    </SwipeModal>
  )
})
)
