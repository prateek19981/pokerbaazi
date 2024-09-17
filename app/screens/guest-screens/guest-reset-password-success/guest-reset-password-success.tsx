import React from 'react'
import { View } from 'react-native'
import { useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'

import { CustomImage, ScreenHeader, CustomFastText, CustomTouchableOpacity } from '@components'
import { useTheme } from '@theme'

import { makeStyles } from './guest-reset-password-success.styles'
import { getImage } from '@assets'

export const GuestResetPasswordSuccess: React.FunctionComponent = observer(() => {
  const navigation = useNavigation()
  const { colors } = useTheme()
  const styles = makeStyles(colors)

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
