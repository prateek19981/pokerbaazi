import * as React from 'react'
import { useEffect, useRef, useState } from 'react'
import {
  InteractionManager,
  Keyboard,
  KeyboardAvoidingView,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from 'react-native'

import { useFocusEffect } from '@react-navigation/native'
import isEmpty from 'lodash/isEmpty'
import { Button } from 'react-native-elements'

import { BetterInput, CardView, LoadProgress, useToaster } from '@components'
import { colors, Icon } from '@theme'
import { validate } from '@utils'

import { styles } from './pan.styles'

import PanCard from './assets/pan-card.svg'
import UnderProcess from './assets/under-process.svg'

import { useStores } from '@models'
import { observer } from 'mobx-react-lite'

export interface PanScreenProps {}

const ScreenID = 'PANNUMBER'

const panNumberConstraints = {
  panNumber: {
    format: {
      pattern: "([A-Z]){5}([0-9]){4}([A-Z]){1}$",
      message: "^Invalid pan number"
    }
  }
}

export const Pan: React.FunctionComponent<PanScreenProps> = observer(props => {
  const panRef = useRef(null)
  const [panNumber, setPanNumber] = useState('')
  const [errorMsgForPan, setErrorMsgForPan] = useState('')
  const [isLoadingProfileDetails, setIsLoadingProfileDetails] = useState(true)
  const [isLoading, setIsLoading] = useState(false)

  const rootStore = useStores()

  const {
    postDocDetails, getKycRemainingSteps, kycRemainingSteps, documentNo, getProfileDetails, panCard
  } = rootStore.UserStore

  /**
   * Will show messages for given key thrown by API call
   * */
  useToaster(ScreenID, rootStore.UserStore)

  useFocusEffect(
    React.useCallback(() => {
      const task = InteractionManager.runAfterInteractions(() => {
        panRef.current && panRef.current.focus()
      })

      return () => task.cancel()
    }, []),
  )

  const getDetails = async () => {
    await getProfileDetails(ScreenID, ['pan_detail'])
  }

  useEffect(() => {
    const task = InteractionManager.runAfterInteractions(() => {
      (async () => {
        setIsLoadingProfileDetails(true)
        const { kycRemainingStep } = await getKycRemainingSteps(ScreenID)
        if (kycRemainingStep === 1) await getDetails()
        setIsLoadingProfileDetails(false)
      })()
    })
    return () => {
      task.cancel()
    }
  }, [])

  const onSubmit = async () => {
    Keyboard.dismiss()
    const error = validate(panNumberConstraints, { panNumber })
    if (!isEmpty(error)) {
      if (error.panNumber) {
        setErrorMsgForPan(error.panNumber[0])
      }
      return
    }

    const payload = {
      'doc_type': 'pan',
      'doc_no': panNumber
    }

    setIsLoading(true)
    await postDocDetails(ScreenID, payload)
    await getKycRemainingSteps(ScreenID)
    setIsLoading(false)

  }

  const handlePanNumberChange = (text) => {
    if (!/[^a-z0-9]/gi.test(text)) {
      setPanNumber(text.toUpperCase())
      setErrorMsgForPan('')
    }
  }

  let content = (
    <CardView style={styles.PanForm}>
      <View style={styles.PanTextContainer}>
        <PanCard />
        <Text style={styles.PanDetails}>Enter your PAN Details</Text>
      </View>
      <View style={styles.InputContainer}>
        <BetterInput
          placeholder={'PAN Number'}
          value={panNumber}
          maxLength={10}
          returnKeyType={'next'}
          containerStyle={styles.LoginInput}
          onChangeText={handlePanNumberChange}
          ref={panRef}
          descriptiveText={'10 characters PAN number'}
          descriptiveTextStyle={styles.LoginInputText}
          isError={errorMsgForPan}
          errorText={errorMsgForPan}
          editable={!isLoading}
          onSubmitEditing={() => Keyboard.dismiss()}
        />
      </View>
      <View style={styles.VerifyButtonContainer}>
        <Button
          title='VERIFY'
          type='solid'
          raised={true}
          disabled={!panNumber || isLoading}
          buttonStyle={styles.NextButtonContainer}
          titleStyle={styles.VerifyText}
          onPress={onSubmit}
          loading={isLoading}
        />
      </View>
    </CardView>
  )

  if (kycRemainingSteps.kycRemainingStep === 2 && kycRemainingSteps.kycStepStatus.toLowerCase() === 'review') {
    content = (
      <View>
        <CardView style={styles.UnderProcessPanCardView}>
          <View style={styles.UnderProcessVerifiedContainer}>
            <View style={styles.PanIconTextView}>
              <PanCard />
              <View style={styles.PanTextView}>
                <Text style={styles.PanTextOne}>Your PAN is being verified</Text>
                <Text style={styles.PanTextTwo}>Pan No: {kycRemainingSteps.documentNo}</Text>
              </View>
            </View>
            <UnderProcess />
          </View>
        </CardView>
      </View>
    )
  }

  if (kycRemainingSteps.kycRemainingStep !== 2) {
    content = (
      <CardView
        style={styles.VerifiedPanCardView}
      >
        <View style={styles.UnderProcessVerifiedContainer}>
          <View style={styles.PanIconTextView}>
            <PanCard />
            <View style={styles.PanTextView}>
              <Text style={styles.PanTextOne}>Your PAN is verified</Text>
              <Text style={styles.PanTextTwo}>Pan No: {panCard.panNumber}</Text>
            </View>
          </View>
          <Icon name={'checkbox-checked'} size={30} color={colors.palette.green22} />
        </View>
      </CardView>
    )
  }

  return (
    <KeyboardAvoidingView style={styles.Container}>
      {isLoadingProfileDetails ? (<View style={styles.Loader}><LoadProgress visible={true} /></View>)
        : <ScrollView keyboardShouldPersistTaps={'handled'}>{content}</ScrollView>}
    </KeyboardAvoidingView>
  )
})
