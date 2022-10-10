import React, { useEffect, useState } from 'react'
import { Text, View } from 'react-native'

import { CustomImage, CustomTouchableOpacity } from '@components'
import { useStores } from '@models'
import { AppHaptics, deeplinkNavigate } from '@utils'

import { SwipeModal } from '../../../swipe-modal'
import { styles } from './notification.style'
import { colors } from '@theme'

interface NotificationProps {
   data: any,
   title: string,
   body: string,
   remove: any,
   duration?: number
   navigation?: any
}

export const Notification: React.FunctionComponent<NotificationProps> = ({ data, title, body, remove, navigation, duration = 3 }) => {
   const store = useStores()
   const [isVisible, setVisible] = useState(true)
   
   const removeDialogFromStore = () => {
      setTimeout(remove, 250)
   }

   const onModalHide = () => {
      setVisible(false)
      removeDialogFromStore()
   }

   useEffect(() => {
      (() => {
         if (store.PokerTables.isVibrationSelected) {
            AppHaptics.notificationAsync(AppHaptics.NotificationFeedbackType.Error)
         }
      })()

      setTimeout(onModalHide, duration * 1000)
   }, [])

   const handlePress = () => {
      const actualRedirectionParams = JSON.parse(data.redirectionParams)
      const actualData = { ...data, redirectionParams: actualRedirectionParams }
      deeplinkNavigate(navigation, actualData, store)
   }

   return (
      <SwipeModal
         isVisible={isVisible}
         backdropColor={colors.palette.transparent}
         onBackdropPress={onModalHide}
         slideDirection={'top'}
         enableSwipe={true}
         onModalHide={onModalHide}
         animationOffset={150}
         showHeader={false}
         containerStyle={styles.ModalContainerStyle}
      >
         <CustomTouchableOpacity activeOpacity={1} onPress={handlePress} style={styles.Container}>
            {data?.imageUrl && <CustomImage source={{ uri: data?.imageUrl }} style={styles.IconImage} />}
            <View style={data?.imageUrl && styles.WithImageView}>
               <Text style={styles.Title}>{title}</Text>
               <Text style={styles.Body}>{body}</Text>
            </View>
         </CustomTouchableOpacity>
      </SwipeModal>
   )
}