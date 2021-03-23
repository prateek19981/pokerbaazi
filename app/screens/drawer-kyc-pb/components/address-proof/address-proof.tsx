import * as React from 'react'
import { useRef, useState } from 'react'
import {
  Alert,
  Animated,
  Image,
  InteractionManager,
  Keyboard, ScrollView,
  Text,
  TouchableOpacity,
  View,
} from 'react-native'

import { useFocusEffect } from '@react-navigation/native'
import RNPickerSelect from 'react-native-picker-select'
import * as ImagePicker from 'expo-image-picker'
import Constants from 'expo-constants'
import * as Permissions from 'expo-permissions'

import { styles, pickerSelectStyles } from './address-proof.styles'
import Id from './assets/id-card.svg'
import { BetterInput, CardView } from '../../../../components'
import { colors, fonts, Icon } from '@theme'

export interface AddressProofScreenProps {
  isUnderline?: boolean
}

export const AddressProof: React.FunctionComponent<AddressProofScreenProps> = props => {
  const {
    isUnderline = true,
  } = props
  const [documentNumber, setDocumentNumber] = useState('')
  // const documentRef = useRef(null)
  const documentType = ['Aadhaar', 'Others']
  const [frontImageSource, setFrontImageSource] = useState(null)
  const [backImageSource, setBackImageSource] = useState(null)
  // const [pickerValue, setPickerValue] = useState('Aadhaar')
  // const buttons = documentType.map(() => ({
  //   check: useState(false),
  //   value: useState(new Animated.Value(0)),
  //   state: useState(false),
  // }))
  // const documentTypeRef = documentType.map(() => useRef(null))

  const getPermissionAsync = async () => {
    if (Constants.platform.ios) {
      const { status } = await Permissions.askAsync(Permissions.CAMERA_ROLL)
      if (status !== 'granted') {
        Alert.alert('Sorry, we need camera roll permissions to make this work!')
      }
    }
  }

  useFocusEffect(
    React.useCallback(() => {
      const task = InteractionManager.runAfterInteractions(() => {
        // documentRef.current.focus()
        getPermissionAsync().catch(err => console.warn(err))
      })

      return () => task.cancel()
    }, []),
  )

  const pickImage = async type => {
    try {
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.All,
        allowsEditing: true,
        aspect: [4, 3],
        quality: 1,
      })
      if (!result.cancelled) {
        if (type === 'front') {
          // setFrontImageSource(result.uri)
        } else {
          // setBackImageSource(result.uri)
        }
      }
    } catch (err) {
      console.error(err)
    }
  }

  return (
    <ScrollView>
      <CardView style={styles.Container}>
        <View style={styles.AddressProofWrapper}>
          <Id style={styles.AddressProofLogo} />
          <Text style={styles.AddressProofDescription}>Upload your address proof</Text>
        </View>
        <View>
          <Text style={styles.DocumentNumberText}>
            Document Type
          </Text>
          <View style={{ marginHorizontal: 10, borderBottomWidth: 1, borderColor: colors.palette.greyBF }}>
            <RNPickerSelect
              placeholder={{
                label: 'Select',
                value: null,
              }}
              style={pickerSelectStyles}
              onValueChange={(value) => console.log(value)}
              items={[
                { label: 'Aadhaar', value: 'aadhaar' },
                { label: 'Driving License', value: 'dl' },
                { label: 'Voter ID', value: 'voter' },
              ]}
            />
          </View>

          {/* <Picker selectedValue={'Aadhaar'} style={{width: '100%' }}> */}
          {/*  <Picker.Item label={'Aadhaar'} value={'1'} /> */}
          {/*  <Picker.Item label={'Driving License'} value={'2'} /> */}
          {/*  <Picker.Item label={'Voter Card'} value={'3'} /> */}
          {/* </Picker> */}
          <Text style={{ ...styles.DocumentNumberText, marginTop: 5 }}>
            Select a document type
          </Text>
        </View>

        <BetterInput
          placeholder={'Document Number'}
          placeholderStyle={{ fontSize: 12, borderBottomColor: colors.palette.greyBF }}
          descriptiveText={' '}
          maxLength={5}
          returnKeyType={'done'}
          keyboardType={'number-pad'}
          value={documentNumber}
          onChangeText={text => {
            if (/^\d*$/.test(text)) {
              setDocumentNumber(text)
            }
          }}
          onSubmitEditing={() => {
            Keyboard.dismiss()
          }}
        />
        <Text style={styles.DocumentNumberText}>Unique Document Number</Text>
        <View style={styles.UploadDocumentWrapper}>
          <TouchableOpacity
            style={[
              styles.UploadDocumentButton,
              !frontImageSource && styles.UploadDocumentWrapperBorder,
              styles.PlusButtonPosition,
            ]}
            onPress={() => pickImage('front')}
            activeOpacity={0.75}
          >
            {frontImageSource ? (
              <Image source={{ uri: frontImageSource }} style={styles.UploadDocumentUploadedImage} />
            ) : (
              <>
                <Icon name={'addition-rounded'} size={24} color={colors.palette.blue04} />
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
            onPress={() => pickImage('back')}
            activeOpacity={0.75}
          >
            {backImageSource ? (
              <Image source={{ uri: backImageSource }} style={styles.UploadDocumentUploadedImage} />
            ) : (
              <>
                <Icon name={'addition-rounded'} size={24} color={colors.palette.blue04} />
                <Text style={styles.UploadDocumentButtonTitle}>Back Side</Text>
              </>
            )}
          </TouchableOpacity>
        </View>
        <View style={styles.ImageValidationNoteWrapper}>
          <Text style={styles.ImageValidationNoteNote}>
            Note:{' '}
            <Text style={styles.ImageValidationNoteDescription}>Image formats supported are JPG,PNG & JPEG.
              Maximum</Text>
          </Text>
          <Text style={styles.ImageValidationNoteSubDescription}>size supported is 5MB</Text>
        </View>
        <TouchableOpacity activeOpacity={0.6} onPress={() => {
        }} style={styles.VerificationButtonWrapper}>
          <Text style={styles.VerificationButtonTitle}>VERIFY</Text>
        </TouchableOpacity>
      </CardView>
    </ScrollView>
  )
}
