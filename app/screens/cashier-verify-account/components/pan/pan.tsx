import * as React from 'react'
import { useRef, useState } from 'react'
import { InteractionManager, Keyboard, ScrollView, Text, TouchableOpacity, View } from 'react-native'

import { styles } from './pan.styles'
import PanCard from './assets/pan-card.svg'
import UnderProcess from './assets/under-process.svg'

import { useFocusEffect } from '@react-navigation/native'

import { BetterInput, CardView } from '../../../../components'
import { colors, Icon } from '@theme'

export interface PanScreenProps {
}

export const Pan: React.FunctionComponent<PanScreenProps> = (props) => {
  const [pan, setPan] = useState('')
  const panRef = useRef(null)
  const [underProcessPan, setUnderProcessPan] = useState(false)
  const [verifiedPan, setVerifiedPan] = useState(false)

  useFocusEffect(
    React.useCallback(() => {
      const task = InteractionManager.runAfterInteractions(() => {
        panRef.current && panRef.current.focus()
      })

      return () => task.cancel()
    }, []),
  )

  let content = (
    <CardView style={styles.PanForm}>
      <View style={styles.PanTextContainer}>
        <PanCard/>
        <Text style={styles.PanDetails}>Enter your PAN Details</Text>
      </View>
      <View style={styles.InputContainer}>
        <BetterInput
          placeholder={'PAN Number'}
          value={pan}
          returnKeyType={'next'}
          containerStyle={styles.LoginInput}
          onChangeText={(text) => {
            setPan(text)
          }}
          ref={panRef}
          descriptiveText={'10 characters PAN number'}
          descriptiveTextStyle={styles.LoginInputText}
          onSubmitEditing={() => Keyboard.dismiss()}
        />
      </View>
      <TouchableOpacity
        onPress={() => {
        }}
        style={styles.VerifyButtonContainer}>
        <Text style={styles.VerifyText}>VERIFY</Text>
      </TouchableOpacity>
    </CardView>
  )

  if (underProcessPan) {
    content = (
      <View>
        <CardView style={styles.UnderProcessPanCardView}>
          <View style={styles.UnderProcessVerifiedContainer}>
            <View style={styles.PanIconTextView}>
              <PanCard/>
              <View style={styles.PanTextView}>
                <Text style={styles.PanTextOne}>Your PAN is being verified</Text>
                <Text style={styles.PanTextTwo}>ANGPT7643R</Text>
              </View>
            </View>
            <UnderProcess/>
          </View>
        </CardView>
        <TouchableOpacity
          onPress={() => {
          }}
          style={styles.NextButtonContainer}>
          <Text style={styles.VerifyText}>NEXT</Text>
        </TouchableOpacity>
      </View>
    )
  }

  if (verifiedPan) {
    content = (
      <CardView
        /* eslint-disable-next-line react-native/no-color-literals */
        style={styles.VerifiedPanCardView}
      >
        <View style={styles.UnderProcessVerifiedContainer}>
          <View style={styles.PanIconTextView}>
            <PanCard/>
            <View style={styles.PanTextView}>
              <Text style={styles.PanTextOne}>Your PAN is verified</Text>
              <Text style={styles.PanTextTwo}>ANGPT7643R</Text>
            </View>
          </View>
          <Icon name={'checkbox-checked'} size={30} color={colors.palette.green22}/>
        </View>
      </CardView>
    )
  }

  return <ScrollView contentContainerStyle={styles.ContentContainer} style={styles.Container}>{content}</ScrollView>
}
