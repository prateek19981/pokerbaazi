import React, { JSX, useRef, useState } from 'react'
import { Text, TextInput, View } from 'react-native'
import { CustomFastText, CustomImage, CustomTextInput, CustomTouchableOpacity } from '@components'
import { useStores } from '@models'
import { colors } from '@theme'

import { Story, UseCase } from '../../views'
import { styles } from './notifications.styles'

export const Notification = (props: { image?: boolean }): JSX.Element => {
  const { image} = props

  const title = image ? 'SERVER MAINTENANCE TILL 9:00 AM' : 'Server Maintenance Till 9:00 AM'
  const message = image ? 'For a better experience, we will start updating our servers in 30 minutes. We request you to close any active table(s) before time.' : 'We are updating our servers for a better gaming experience, because you deserve the best.'

  return (
    <View style={styles.Container}>
      {image && <CustomImage source={{ uri: 'https://pngimg.com/uploads/pokemon/pokemon_PNG129.png' }} contentFit={'contain'} style={styles.DangerImage} />}
      <View style={image && styles.WithImageView}>
        <Text style={styles.Title}>{title}</Text>
        <Text style={styles.Message}>{message}</Text>
      </View>
    </View>
  )
}

export const Notifications = (): JSX.Element => {

  const store = useStores()

  const titleInputRef = useRef<TextInput>(null)
  const [titleText, onChangeTitleText] = useState<string>('PokerBaazi')

  const descInputRef = useRef<TextInput>(null)
  const [descText, onChangeDescText] = useState<string>('New Notification')

  const onNotificationPress = (image = false): void => {
    store.ToasterStore.showNotification({
      title: titleText,
      description: descText,
      numberOfLinesDescription: 10,
      imageUrl: image ? 'https://web.pokerbaazicdn.com/asset/images/sppe-2.webp' : null,
      data: '',
      messageId: '',
      sentTime: '',
      duration: 5000000,
      redirectionData: {}
    })
  }

  return (
    <Story>
      <UseCase text='Notification Without Image'>
        <View style={styles.NotificationContainer}>
          <Notification />
        </View>
      </UseCase>
      <UseCase text='Notification With Image'>
        <View style={styles.NotificationContainer}>
          <Notification image={true} />
        </View>
      </UseCase>
      <UseCase text='Show Notification'>
        <View style={styles.NotificationButtons}>
          <CustomTextInput
            ref={titleInputRef}
            multiline={true}
            autoFocus={false}
            maxLength={250}
            style={styles.Input}
            placeholderTextColor={colors.palette.grey83}
            onChangeText={onChangeTitleText}
            value={titleText}
            underlineColorAndroid={colors.palette.transparent}
          />
          <CustomTextInput
            ref={descInputRef}
            multiline={true}
            autoFocus={false}
            maxLength={250}
            style={styles.Input}
            placeholderTextColor={colors.palette.grey83}
            onChangeText={onChangeDescText}
            value={descText}
            underlineColorAndroid={colors.palette.transparent}
          />
          <CustomTouchableOpacity style={styles.NotificationButton} onPress={() => onNotificationPress(true)}>
            <CustomFastText style={styles.NotificationText}>Show Notification (Image)</CustomFastText>
          </CustomTouchableOpacity>
          <CustomTouchableOpacity style={styles.NotificationButton} onPress={() => onNotificationPress(false)}>
            <CustomFastText style={styles.NotificationText}>Show Notification</CustomFastText>
          </CustomTouchableOpacity>
        </View>
      </UseCase>
    </Story>
  )
}
