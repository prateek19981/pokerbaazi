import * as React from 'react'
import { Linking, View } from 'react-native'

import { translate } from '@translate'
import { config } from '@config'
import { CustomText, CustomTouchableOpacity } from '@components'

import { styles } from './not-eligible-for-invite.styles'

const NotEligibleForInvite = () => {
  const sendEmail = () => Linking.openURL('mailto:' + config.SUPPORT_CONFIG.EMAIL_ID)

  return (
    <View style={styles.BlockedUserContainer}>
      <View style={styles.BlockedUserBlock}>
        <CustomText style={styles.BlockedUserHeading}>{translate('inviteAndEarn.notEligibleHeading')}</CustomText>
        <View style={styles.RowCentered}>
          <CustomText>{translate('inviteAndEarn.please')}</CustomText>
          <CustomText style={styles.BlockedUserSupportText}> {translate('inviteAndEarn.contactCustomerSupport')}</CustomText>
        </View>
        <CustomText>{translate('inviteAndEarn.callForQueries')}</CustomText>
        <CustomTouchableOpacity onPress={sendEmail}>
          <CustomText style={styles.BlockedUserEmailText}>{translate('inviteAndEarn.emailUsAt').replace("__SUPPORT_MAIL__", config.SUPPORT_CONFIG.EMAIL_ID)}</CustomText>
        </CustomTouchableOpacity>
      </View>
    </View>
  )
}

export default NotEligibleForInvite
