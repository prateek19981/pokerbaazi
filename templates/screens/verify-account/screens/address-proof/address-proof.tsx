import * as React from 'react'
import { useRef, useState } from 'react'
import {
  Animated,
  Image,
  InteractionManager,
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from 'react-native'

import { useFocusEffect } from '@react-navigation/native'

import styles from './address-proof.styles'
import Id from './assets/id-card.svg'
import Checked from './assets/checked-mark.svg'
import Plus from './assets/plus.svg'

import { LoginInput } from '../../../../components'

export interface AddressProofScreenProps {
}

export const AddressProof: React.FunctionComponent<AddressProofScreenProps> = (props => {
  const [documentNumber, setDocumentNumber] = useState('')
  const documentRef = useRef(null)
  const documentType = ['Aadhaar', 'Others']
  const [frontImageSource, setFrontImageSource] = useState(null)
  const [backImageSource, setBackImageSource] = useState(null)
  const buttons = documentType.map(() => ({
    check: useState(false),
    value: useState(new Animated.Value(0)),
    state: useState(false),
  }))
  const documentTypeRef = documentType.map(() => useRef(null))

  useFocusEffect(
    React.useCallback(() => {
      const task = InteractionManager.runAfterInteractions(() => {
        documentRef.current.focus()
      })

      return () => task.cancel()
    }, []),
  )


  return (
    <KeyboardAvoidingView
      behavior={Platform.OS == 'ios' ? 'padding' : 'height'}
      keyboardVerticalOffset={120}
      style={styles.Flex}
    >
      <ScrollView style={styles.Wrapper}>
        <View style={styles.SubWrapper}>
          <View style={styles.AddressProofWrapper}>
            <Id style={styles.AddressProofLogo}/>
            <Text style={styles.AddressProofDescription}>Upload your address proof</Text>
          </View>
          <View style={styles.SelectDocumentWrapper}>
            <Text style={styles.SelectDocumentDescription}>Select Document Type</Text>
            <View style={styles.DocumentTypeButtonWrapper}>
              {documentType.map((value, index) => {
                const titleColor = buttons[index].value[0].interpolate({
                  inputRange: [0, 1],
                  outputRange: [
                    styles.DocumentTypeButtonTitle.color,
                    styles.DocumentTypeButtonTitleChecked.color,
                  ],
                })

                const borderColor = buttons[index].value[0].interpolate({
                  inputRange: [0, 1],
                  outputRange: [
                    styles.DocumentTypeButtonButtonBorder.borderColor,
                    buttons[index].check[1] && styles.DocumentTypeButtonBorderChecked.borderColor,
                  ],
                })

                const iconWidth = buttons[index].value[0].interpolate({
                  inputRange: [0, 1],
                  outputRange: [0, 12 + 4],
                })

                const iconOpacity = buttons[index].value[0]

                const iconScale = buttons[index].value[0]

                const iconContainerStyle = {
                  width: iconWidth,
                  opacity: iconOpacity,
                  transform: [{ scale: iconScale }],
                }

                return (
                  <TouchableOpacity
                    activeOpacity={0.75}
                    key={index}
                    style={styles.DocumentTypeButtonButtonWrapper}
                    ref={documentTypeRef[index]}
                    onPress={() => {
                    }}
                  >
                    <Animated.View style={[styles.DocumentTypeButtonButtonBorder, { borderColor }]}>
                      <Animated.View style={[styles.DocumentTypeButtonIcon, iconContainerStyle]}>
                        <Checked height={12} width={12}/>
                      </Animated.View>
                      <Animated.Text
                        style={[styles.DocumentTypeButtonTitle, { color: titleColor }]}
                      >
                        {value}
                      </Animated.Text>
                    </Animated.View>
                  </TouchableOpacity>
                )
              })}
            </View>
          </View>
          <LoginInput
            placeholder={'Document Number'}
            descriptiveText={'Unique Document Number'}
            onChangeText={text => {
              setDocumentNumber(text)
            }}
            reference={documentRef}
            onSubmitEditing={() => {
              Keyboard.dismiss()
            }}
            value={documentNumber}
          />
          <View style={styles.UploadDocumentWrapper}>
            <TouchableOpacity
              style={[
                styles.UploadDocumentButton,
                !frontImageSource && styles.UploadDocumentWrapperBorder,
                styles.PlusButtonPosition,
              ]}
              onPress={() => {
              }}
              activeOpacity={0.75}
            >
              {frontImageSource ? (
                <Image source={frontImageSource} style={styles.UploadDocumentUploadedImage}/>
              ) : (
                <>
                  <Plus/>
                  <Text style={styles.UploadDocumentButtonTitle}>Front Side</Text>
                </>
              )}
            </TouchableOpacity>
            <TouchableOpacity
              style={[
                styles.UploadDocumentButton,
                !backImageSource && styles.UploadDocumentWrapperBorder,
                styles.BackSideButtonPosition,
              ]}
              onPress={() => {
              }}
              activeOpacity={0.75}
            >
              {backImageSource ? (
                <Image source={backImageSource} style={styles.UploadDocumentUploadedImage}/>
              ) : (
                <>
                  <Plus/>
                  <Text style={styles.UploadDocumentButtonTitle}>Back Side</Text>
                </>
              )}
            </TouchableOpacity>
          </View>
          <View style={styles.ImageValidationNoteWrapper}>
            <Text style={styles.ImageValidationNoteNote}>
              Note:{' '}
              <Text style={styles.ImageValidationNoteDescription}>
                Image formats supported are JPG,PNG & JPEG. Maximum
              </Text>
            </Text>
            <Text style={styles.ImageValidationNoteSubDescription}>size supported is 5MB</Text>
          </View>
          <TouchableOpacity activeOpacity={0.6} onPress={() => {
          }} style={styles.VerificationButtonWrapper}>
            <Text style={styles.VerificationButtonTitle}>VERIFY</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  )
})
