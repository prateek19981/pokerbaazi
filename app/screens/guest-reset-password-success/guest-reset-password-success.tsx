import React from 'react'
import { KeyboardAvoidingView, Platform, ScrollView, Text } from 'react-native'
import { useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'

import { Button, ScreenHeader } from '@components'
import { makeStyles } from './guest-reset-password-success.styles'
import { Icon, useTheme } from '@theme'

export const GuestResetPasswordSuccess: React.FunctionComponent = observer(() => {
  const navigation = useNavigation()
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  return (
    <>
      <ScreenHeader showBackButton={false}/>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : null}
        style={styles.KeyboardView}>
        <ScrollView contentContainerStyle={styles.ContentContainer} keyboardShouldPersistTaps={'handled'}>
          <Icon name={'tick-icon'} size={41} color={colors.palette.green65} style={styles.icon}/>
          <Text style={styles.label}>
            Your password has been reset successfully. Proceed to login now.
          </Text>
          <Button
            title="PROCEED TO LOGIN"
            type="solid"
            raised={true}
            buttonStyle={[styles.ChangeButton]}
            titleStyle={styles.ChangeButtonText}
            onPress={() => navigation.navigate('GuestLoginCredentials')}
            containerStyle={styles.ButtonRadius}
          />
        </ScrollView>
      </KeyboardAvoidingView>
    </>
  )
})
