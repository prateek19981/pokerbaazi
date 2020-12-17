import * as React from 'react'
import { Alert, View } from 'react-native'
import FacebookIcon from './assets/facebook-logo.svg'
import GoogleIcon from './assets/google-logo.svg'
import { styles } from './base-provider.styles'
import { Button } from 'react-native-elements'
import { colors } from '@theme'

const BUTTON_ACTIVE_OPACITY = 0.6
const MAX_LENGTH = 10

export const BaseProviderExpo: React.FunctionComponent = (props) => {

  const onPress = () => {
    Alert.alert('This only works in production build')
  }

  return (
    <View style={styles.LoginButtonContainer}>
      <Button
        title="Facebook"
        type="solid"
        raised={true}
        containerStyle={styles.SocialLoginButtonContainer}
        buttonStyle={styles.SocialLoginButton}
        titleStyle={styles.SocialLoginButtonText}
        onPress={onPress}
        loadingProps={{ color: colors.palette.darkGrey }}
        icon={
          <View style={styles.SocialLoginButtonIcon}>
            <FacebookIcon />
          </View>
        }
      />
      <Button
        title="Google"
        type="solid"
        raised={true}
        containerStyle={styles.SocialLoginButtonContainer}
        buttonStyle={styles.SocialLoginButton}
        titleStyle={styles.SocialLoginButtonText}
        onPress={onPress}
        loadingProps={{ color: colors.palette.darkGrey }}
        icon={
          <View style={styles.SocialLoginButtonIcon}>
            <GoogleIcon />
          </View>
        }
      />
    </View>
  )
}
