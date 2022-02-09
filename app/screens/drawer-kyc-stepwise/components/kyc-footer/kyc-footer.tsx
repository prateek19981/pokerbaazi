import React from 'react'
import { Text, TouchableOpacity, View } from 'react-native'
import { makeStyles } from './kyc-footer.styles'
import { config } from '@config'
import { useNavigation } from '@react-navigation/native'
import { useStores } from '@models'
import { useTheme } from '@theme'

interface KycFooterProps {}

export const KycFooter: React.FunctionComponent<KycFooterProps> = () => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const navigation = useNavigation()
  const store = useStores()

  const goToFaq = () => {
    const { getProfileQueryString } = store.UserStore
    const queryString = getProfileQueryString()
    navigation.navigate('BrowserView', { uri: `${config.FAQ}?${queryString}`, title: 'FAQs', showHeader: false })
  }

  const goToSupport = () => {
    const { getProfileQueryString } = store.UserStore
    const queryString = getProfileQueryString()
    navigation.navigate('BrowserView', {
      uri: `${config.CHAT_WITH_US}?${queryString}`,
      title: 'Helpdesk',
      showHeader: false,
    })
  }

  return (
    <View style={styles.FaqButtonContainer}>
      <TouchableOpacity onPress={goToFaq} style={styles.Button}>
        <Text style={styles.ButtonText}>View FAQs</Text>
      </TouchableOpacity>
      <TouchableOpacity onPress={goToSupport} style={[styles.Button, styles.LeftSpace]}>
        <Text style={styles.ButtonText}>Chat with us</Text>
      </TouchableOpacity>
    </View>
  )
}
