import React from 'react'
import { View, Text, TouchableOpacity, Linking } from 'react-native'
import { CardView } from '@components'
import { styles } from './style'

function BannedUser() {
  return (
    <View style={styles.Container}>
      <CardView style={styles.CardContainer}>
        <Text style={[styles.HeaderText, styles.HeaderTextContainer]}>
          uh-oh! You are unfortunately not eligible for this reward promotion.
        </Text>
        <Text style={styles.NormalText}>
          Incase of any further queries, write to us at
        </Text>
        <TouchableOpacity onPress={() => Linking.openURL('mailto:support@example.com')}>
          <Text style={styles.SupportEmailText}>
            abc@gmail.com
          </Text>
        </TouchableOpacity>
      </CardView>
    </View>
  )
}

export default BannedUser
