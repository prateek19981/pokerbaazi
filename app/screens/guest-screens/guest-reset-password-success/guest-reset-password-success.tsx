import React from 'react'
import { View } from 'react-native'
import { useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'

import { Button, CustomLinearGradient, CustomImage, CustomText, ScreenHeader, CustomFastText, CustomTouchableOpacity } from '@components'
import { useTheme } from '@theme'
import { images } from '@utils'

import { makeStyles } from './guest-reset-password-success.styles'
import { getImage } from '@assets'

export const GuestResetPasswordSuccess: React.FunctionComponent = observer(() => {
  const navigation = useNavigation()
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  return (
    <View style={styles.Container}>
      <ScreenHeader style={styles.HeaderContainer} leftComponent={<></>} />
      <View style={styles.ContentContainer}>
        <CustomImage source={getImage('verified_green')} style={styles.icon}/>
        <CustomFastText style={styles.label}>Your password has been reset successfully. Proceed to log in now.</CustomFastText>
        <View style={styles.ProceedButton}>
          <CustomTouchableOpacity style={styles.ChangeButton} onPress={() => navigation.navigate('GuestLoginCredentials')}>
            <CustomFastText style={styles.ChangeButtonText}>Proceed to Log in</CustomFastText>
          </CustomTouchableOpacity>
        </View>
      </View>
    </View>
  )
})
