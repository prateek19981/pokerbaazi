import React from 'react'
import { Text, View } from 'react-native'
import { useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'
import LinearGradient from 'react-native-linear-gradient'

import { Button, CustomImage, CustomImageBackground, ScreenHeader } from '@components'
import { useTheme } from '@theme'
import { images } from '@utils'

import { makeStyles } from './guest-reset-password-success.styles'

export const GuestResetPasswordSuccess: React.FunctionComponent = observer(() => {
  const navigation = useNavigation()
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  return (
    <CustomImageBackground style={styles.Container} source={images['image_welcome_background']}>
      <ScreenHeader showBackButton={false} containerStyle={styles.HeaderContainer} />
      <View style={styles.ContentContainer}>
        <CustomImage source={images['username_update_success']} style={styles.icon}/>
        <Text style={styles.label}>
          Your password has been reset successfully. Proceed to log in now.
        </Text>
        <View style={styles.ProceedButton}>
          <Button
            title="Proceed to Log in"
            type="solid"
            raised={true}
            buttonStyle={[styles.ChangeButton]}
            titleStyle={styles.ChangeButtonText}
            onPress={() => navigation.navigate('GuestLoginCredentials')}
            containerStyle={styles.ButtonRadius}
            linearGradientProps={{
              colors: [colors.palette.green2FC, colors.palette.green44A],
              start: { x: 0.5, y: 0 },
              end: { x: 0.5, y: 1 },
            }}
            ViewComponent={LinearGradient}
          />
        </View>
      </View>
    </CustomImageBackground>
  )
})
