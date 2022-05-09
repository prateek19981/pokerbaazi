import React, { forwardRef, memo, useImperativeHandle, useRef } from 'react'
import { Text, View } from 'react-native'

import { SwipeModal } from '../swipe-modal/swipe-modal'

import { CustomTouchableOpacity } from '@components'
import { useStores } from '@models'

import { LoginErrorModalProps } from './error-login.props'
import { styles } from './error-login.styles'

export const LoginErrorModal = memo(forwardRef((props: LoginErrorModalProps, ref) => {
  const loginErrorModalRef = useRef(null)
  const rootStore = useStores()

  const show = useRef(() => {
    loginErrorModalRef.current?.show()
  }).current

  const hide = useRef(() => {
    loginErrorModalRef.current?.hide()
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
          <CustomTouchableOpacity onPress={() => { rootStore.AuthStore.onLoginError() }} style={styles.Button}>
            <Text style={styles.ButtonText}>OK</Text>
          </CustomTouchableOpacity>
        </View>
      </View>

    </SwipeModal>
  )
})
)
