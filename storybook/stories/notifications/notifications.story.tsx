import React from 'react'
import { Text, View } from 'react-native'
import { CustomImage } from '@components'
import { Story } from '../../views'
import { styles } from './notifications.styles'

export const Notification = ({ image = false }) => {
  const title = image ? `SERVER MAINTENANCE TILL 9:00 AM` : `Server Maintenance Till 9:00 AM`
  const message = image ? `For a better experience, we will start updating our servers in 30 minutes. We request you to close any active table(s) before time.` : `We are updating our servers for a better gaming experience, because you deserve the best.`
  
  return (
    <View style={styles.Container}>
      {image && <CustomImage source={{ uri: 'https://pngimg.com/uploads/pokemon/pokemon_PNG129.png' }} style={styles.DangerImage} />}
      <View style={image && styles.WithImageView}>
        <Text style={styles.Title}>{title}</Text>
        <Text style={styles.Message}>{message}</Text>
      </View>
    </View>
  )
}

export const Notifications = () => {
  return (
    <Story>
      <View style={styles.NotificationContainer}>
        <Notification />
      </View>
      <View style={styles.NotificationContainer}>
        <Notification image />
      </View>
    </Story>
  )
}
