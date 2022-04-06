import React from 'react'
import { KeyboardAvoidingView, Platform, ScrollView, Text, View } from 'react-native'
import { useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'

import { ScreenHeader, Button, CustomImage } from '@components'
import { styles } from './poker-school-guest-reset-password-success.styles'
import { colors, Icon } from '@theme'
import { images } from '@utils'

export const PokerSchoolGuestResetPasswordSuccess: React.FunctionComponent = observer(() => {
  const navigation = useNavigation()

  return (
    <View style={styles.Container}>
      <ScreenHeader showBackButton={false}/>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : null}
        style={styles.KeyboardContainer}>
        <ScrollView contentContainerStyle={styles.ScrollContainer} keyboardShouldPersistTaps={'handled'}>
          <View style={styles.ScreenContainer}>
            <Icon name={'tick-icon'} size={56} color={colors.palette.green65} style={styles.Icon}/>
            <Text style={styles.PasswordResetText}>
              Your password has been reset successfully. Proceed to login now.
            </Text>
            <Button
              title="PROCEED TO LOGIN"
              type="solid"
              raised={true}
              buttonStyle={[styles.ChangeButton]}
              titleStyle={styles.ChangeButtonText}
              onPress={() => navigation.navigate('PokerSchoolGuestLoginCredentials')}
              containerStyle={styles.ButtonRadius}
            />
          </View>
          <CustomImage resizeMode={'contain'}
            style={styles.TopLeftBGImage}
            source={images['poker_school_heart_image']} />
          <CustomImage resizeMode={'contain'}
            style={styles.BottomRightBGImage}
            source={images['poker_school_coin_card']} />
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  )
})
