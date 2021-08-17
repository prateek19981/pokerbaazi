import React from 'react'
import { Text, TouchableOpacity, View } from 'react-native'
import { styles } from './kyc-footer.styles'
import { config } from '@config'
import { useNavigation } from '@react-navigation/native'

interface KycFooterProps {}

export const KycFooter: React.FunctionComponent<KycFooterProps> = () => {
  const navigation = useNavigation()

  const goToFaq = () => {
    navigation.navigate('BrowserView', { uri: config.STATIC_SCREENS.NEED_HELP, title: 'FAQs' })
  }

  const goToSupport = () => {
    navigation.navigate('BrowserView', { uri: config.STATIC_SCREENS.SUPPORT, title: 'Need Help' })
  }

  return (
    <View style={styles.FaqButtonContainer}>
      <TouchableOpacity onPress={goToFaq} style={styles.Button}>
        <Text style={styles.ButtonText}>View FAQs</Text>
      </TouchableOpacity>
      <TouchableOpacity onPress={goToSupport} style={[styles.Button, styles.LeftSpace]}>
        <Text style={styles.ButtonText}>Need Help ?</Text>
      </TouchableOpacity>
    </View>
  )
}
