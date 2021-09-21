import { translate } from '@translate'
import * as React from 'react'
import { Linking, Text, TouchableOpacity, View } from 'react-native'
import { styles } from './not-eligible-for-invite.styles'

const NotEligibleForInvite = () => {
  const sendEmail = () => Linking.openURL('mailto:support@pokerbaazi.com')

  return (
    <View style={styles.BlockedUserContainer}>
      <View style={styles.BlockedUserBlock}>
        <Text style={styles.BlockedUserHeading}>{translate("inviteAndEarn.notEligibileHeading")}</Text>
        <View style={styles.RowCentered}>
          <Text>{translate("inviteAndEarn.please")}</Text>
          <Text style={styles.BlockedUserSupportText}> {translate("inviteAndEarn.contactCustomerSupport")}</Text>
        </View>
        <Text>{translate("inviteAndEarn.callForQueries")}</Text>
        <TouchableOpacity onPress={sendEmail}>
          <Text style={styles.BlockedUserEmailText}>{translate("inviteAndEarn.emailUsAt")}</Text>
        </TouchableOpacity>
      </View>
    </View>
  )
}

export default NotEligibleForInvite
