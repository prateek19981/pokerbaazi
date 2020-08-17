import React, { useEffect, useRef, useState } from 'react'
import { Alert, Clipboard, Switch, Text, TouchableOpacity } from 'react-native'
import { Box } from '../components/box'
import { FCM } from '../../../../app/services/fcm'
import { Notification } from '../../../../app/services/notification'
import { color } from '../services-screen.styles'

export interface FCMServiceProps {}

export const FCMService: React.FunctionComponent<FCMServiceProps> = () => {
  const fcm = useRef(new FCM()).current
  const notify = useRef(new Notification()).current
  const [active, setActive] = useState<boolean>(false)
  const [subscription, setSubscription] = useState<string>(null)

  const display = notification => {
    if (notification) {
      notify.display({
        title: notification.title,
        message: notification.body,
      })
    } else {
      console.error('Received an empty push notification')
    }
  }

  const showAlert = ({ title, body }) =>
    Alert.alert(
      title,
      body,
      [
        {
          text: 'OK',
          onPress: () => {},
        },
      ],
      { cancelable: false },
    )

  const toggle = async () => {
    fcm.register()
    const permission = await fcm.hasPermission()
    await notify.checkPermissions()
    if (!permission) {
      setActive(false)
      setSubscription('No permission')
    } else if (!active) {
      fcm.onToken(token => {
        if (token) {
          setActive(true)
          setSubscription(token)
        }
      })
    } else {
      await fcm.removeToken()
      setActive(false)
      setSubscription('No permission')
    }
  }

  const writeToClipboard = async () => {
    if (subscription) {
      await Clipboard.setString(subscription || '')
      console.info('[fcmToken]', subscription)
      Alert.alert('Copied to Clipboard!')
    }
  }

  useEffect(() => {
    (async () => await toggle())()
  }, [])

  useEffect(() => {
    if (active) {
      return fcm.onOpened(data => display(data))
    }
  }, [active])

  useEffect(() => {
    if (active) {
      return fcm.onMessage(data => display(data))
    }
  }, [active])

  return (
    <Box title={'Push Notifications'} headerRight={<Switch value={active} onValueChange={toggle} />}>
      {active && (
        <>
          <Text style={{ marginBottom: 10 }}>{(subscription && subscription) || 'no subscription'} </Text>
          <TouchableOpacity onPress={writeToClipboard} delayPressIn={0} activeOpacity={0.3} accessibilityRole="button">
            <Text
              style={{
                textAlign: 'center',
                color: color.GREY_AD,
                fontSize: 14,
                fontWeight: '100',
              }}
            >
              (tap to copy)
            </Text>
          </TouchableOpacity>
        </>
      )}
    </Box>
  )
}
