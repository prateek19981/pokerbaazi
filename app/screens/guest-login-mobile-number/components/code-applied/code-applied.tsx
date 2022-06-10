import React, { useEffect, useState } from 'react'
import { Text, View } from 'react-native'

import { styles } from './code-applied.styles'
import { CustomImage } from '@components'
import { images } from '@utils'
import Modal from "react-native-modal";


export const CodeApplied = () => {

  const [isVisible, setIsVisible] = useState(false)
  const [isTriggered, setIsTriggered] = useState(false)

  useEffect(() => {
    if(!isVisible && !isTriggered) {
        setIsTriggered(true)
        setIsVisible(true)
    }
    if(isVisible && isTriggered) {
        setTimeout(() => {
            setIsVisible(false)
        }, 4000)
    }
  }, [isVisible, isTriggered])
  

  return (
    <Modal isVisible={isVisible} hasBackdrop={false} style={styles.Container} animationInTiming={1500} animationOutTiming={1500}>
        <View style={styles.InviteCodeContainer}>
            <CustomImage source={images['circular_check']} style={styles.CheckImage} />
            <Text style={styles.InviteTitle}>
                Signup code applied
            </Text>
        </View>
    </Modal>
  )
}
