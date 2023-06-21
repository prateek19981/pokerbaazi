import React from 'react'
import { View } from 'react-native'
import { useNavigation } from '@react-navigation/native'

import { CustomText, CustomTouchableOpacity } from '@components'
import { config } from '@config'
import { useStores } from '@models'
import { useTheme } from '@theme'
import { deeplinkNavigate, REDIRECTION_TYPE } from '@utils'

import { makeStyles } from './kyc-footer.styles'

interface KycFooterProps {}

export const KycFooter: React.FunctionComponent<KycFooterProps> = () => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const navigation = useNavigation()
  const store = useStores()

  const goToFaq = () => {
    const queryString = store.UserStore.getProfileQueryString()
    navigation.navigate('BrowserView', { uri: `${config.FAQ}?${queryString}`, title: 'FAQs', showHeader: false })
  }

  const goToSupport = () => {
    deeplinkNavigate(navigation, { redirectionType: REDIRECTION_TYPE.CHAT_BOT }, store)
  }

  return (
    <View style={styles.FaqButtonContainer}>
      <CustomTouchableOpacity onPress={goToFaq} style={styles.Button}>
        <CustomText style={styles.ButtonText}>View FAQs</CustomText>
      </CustomTouchableOpacity>
      <CustomTouchableOpacity onPress={goToSupport} style={[styles.Button, styles.LeftSpace]}>
        <CustomText style={styles.ButtonText}>Chat with us</CustomText>
      </CustomTouchableOpacity>
    </View>
  )
}
