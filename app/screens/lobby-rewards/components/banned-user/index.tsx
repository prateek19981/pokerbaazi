import React from 'react'
import { View, Linking } from 'react-native'

import { CardView, CustomText, CustomTouchableOpacity } from '@components'

import { styles } from './style'

function BannedUser() {
  return (
    <View style={styles.Container}>
      <CardView style={styles.CardContainer}>
        <CustomText style={[styles.HeaderText, styles.HeaderTextContainer]}>
          uh-oh! You are unfortunately not eligible for this reward promotion.
        </CustomText>
        <CustomText style={styles.NormalText}>
          In case of any further queries, write to us at
        </CustomText>
        <CustomTouchableOpacity onPress={() => Linking.openURL('mailto:support@example.com')}>
          <CustomText style={styles.SupportEmailText}>
            abc@gmail.com
          </CustomText>
        </CustomTouchableOpacity>
      </CardView>
    </View>
  )
}

export default BannedUser
