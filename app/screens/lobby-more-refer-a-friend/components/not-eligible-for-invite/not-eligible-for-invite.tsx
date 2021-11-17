import { translate } from '@translate'
import * as React from 'react'
import { Linking, Text, TouchableOpacity, View } from 'react-native'
import { styles } from './not-eligible-for-invite.styles'
import { config } from '@config'

const NotEligibleForInvite = () => {
  const sendEmail = () => Linking.openURL('mailto:' + config.SUPPORT_CONFIG.EMAIL_ID)

  return (
    <View style={styles.BlockedUserContainer}>
      <View style={styles.BlockedUserBlock}>
        <Text style={styles.BlockedUserHeading}>{translate('inviteAndEarn.notEligibleHeading')}</Text>
        <View style={styles.RowCentered}>
          <Text>{translate('inviteAndEarn.please')}</Text>
          <Text style={styles.BlockedUserSupportText}> {translate('inviteAndEarn.contactCustomerSupport')}</Text>
        </View>
        <Text>{translate('inviteAndEarn.callForQueries')}</Text>
        <TouchableOpacity onPress={sendEmail}>
          <Text style={styles.BlockedUserEmailText}>{translate('inviteAndEarn.emailUsAt').replace("__SUPPORT_MAIL__", config.SUPPORT_CONFIG.EMAIL_ID)}</Text>
        </TouchableOpacity>
      </View>
    </View>
  )
}

export default NotEligibleForInvite
