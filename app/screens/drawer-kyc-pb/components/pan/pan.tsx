import React, { useEffect, useRef, useState } from 'react'
import { InteractionManager, Keyboard, KeyboardAvoidingView, Platform, ScrollView, Text, View } from 'react-native'
import { observer } from 'mobx-react-lite'

import isEmpty from 'lodash/isEmpty'

import { BetterInput, CardView, LoadProgress, Button } from '@components'
import { colors, Icon } from '@theme'
import { useStores } from '@models'
import { validate } from '@utils'

import PanCard from './assets/pan-card.svg'
import UnderProcess from './assets/under-process.svg'

import { styles } from './pan.styles'

export interface PanScreenProps {}

const screenId = 'PAN_NUMBER'

const panNumberConstraints = {
  panNumber: {
    format: {
      pattern: "([A-Z]){5}([0-9]){4}([A-Z]){1}$",
      message: "^Invalid pan number"
    }
  }
}

export const Pan: React.FunctionComponent<PanScreenProps> = observer(() => {
  const panRef = useRef(null)
  const [panNumber, setPanNumber] = useState('')
  const [errorMsgForPan, setErrorMsgForPan] = useState('')
  const [isLoadingProfileDetails, setIsLoadingProfileDetails] = useState(true)
  const [isLoading, setIsLoading] = useState(false)

  const rootStore = useStores()

  const { postDocDetails, getKycRemainingSteps, kycRemainingSteps, getProfileDetails, panCard } = rootStore.UserStore

  const getDetails = async () => {
    await getProfileDetails(screenId, ['pan_detail'])
  }

  useEffect(() => {
    const task = InteractionManager.runAfterInteractions(() => {
      (async () => {
        setIsLoadingProfileDetails(true)
        const { kycRemainingStep } = await getKycRemainingSteps(screenId)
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
    await postDocDetails(screenId, payload)
    await getKycRemainingSteps(screenId)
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
          keyboardType={Platform.OS === 'ios' ? 'default' : 'visible-password'}
          // autoFocus={true}
        />
      </View>
      <View style={styles.VerifyButtonContainer}>
        <Button
          title='SUBMIT'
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

  if (kycRemainingSteps.docDetails.pan?.documentStatus === 'review') {
    content = (
      <CardView style={styles.UnderProcessPanCardView}>
        <View style={styles.UnderProcessVerifiedContainer}>
          <View style={styles.PanIconTextView}>
            <PanCard />
            <View style={styles.PanTextView}>
              <Text style={styles.PanTextOne}>Your PAN is being verified</Text>
              <Text style={styles.PanTextTwo}>Pan No: {kycRemainingSteps.docDetails.pan?.documentNumber}</Text>
            </View>
          </View>
          <UnderProcess />
        </View>
      </CardView>
    )
  }

  if (kycRemainingSteps.docDetails.pan.documentStatus === 'success') {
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
    <KeyboardAvoidingView style={styles.Container} behavior={Platform.OS === 'ios' ? 'padding' : null} keyboardVerticalOffset={64} key={rootStore.isAppMinimized}>
      {isLoadingProfileDetails ? (<View style={styles.Loader}><LoadProgress visible={true} /></View>)
        : <ScrollView keyboardShouldPersistTaps={'handled'}>{content}</ScrollView>}
    </KeyboardAvoidingView>
  )
})
