import React, { useState, useEffect, useRef } from 'react'
import { StyleSheet, View } from 'react-native'
import { observer } from 'mobx-react-lite'

import { CleverTap } from '@services'
import { useTheme } from '@theme'
import { useStores } from '@models'

import { CustomText, CustomTouchableOpacity } from '../custom-native-components'
import { SwipeModal } from '../swipe-modal'

import { makeStyles } from './clevertap-native-display.styles'
import { Device } from '@baazi-games/rn-utils-device'

interface ClevertapNativeDisplayType {
  custom_kv : object
}

export const ClevertapNativeDisplay = observer(() => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const store = useStores()

  const { displaySegments, userCurrentSegment } = store.AppConfigStore

  const [nativeKV, setNativeKV] = useState<ClevertapNativeDisplayType>({ custom_kv: null })
  const [segmentSelectionVisible, setSegmentSelectionVisible] = useState(false)

  const onModalHide = () => {
    setSegmentSelectionVisible(false)
  }

  const onSegmentSelected = useRef((segment) => {
    store.AppStaticConfigStore.fetchAppStaticConfig(segment.segmentKey)
    onModalHide()
  }).current

  const getNativeDisplayData = async () => {
    await CleverTap.getAllDisplayUnits((error, response) => {
      if (!error) {
        if (Device.isIOS) {
          setNativeKV(StyleSheet.flatten(response))
        } else {
          try {
            const res = JSON.parse(response)
            if (res) {
              setNativeKV(res)
            }
          } catch (err) {
            console.log('getNativeDisplayData', err)
          }
        }
      }
    })
  }

  useEffect(() => {
    getNativeDisplayData()
    store.AppConfigStore.fetchAllSegments()
  }, [])

  return (
    <>
      <CustomTouchableOpacity onPress={getNativeDisplayData}>
        <CustomText style={styles.HeaderText}>{`Native text: ${JSON.stringify(nativeKV?.custom_kv) || 'NOT FOUND'} `}</CustomText>
      </CustomTouchableOpacity>

      <CustomTouchableOpacity onPress={() => setSegmentSelectionVisible(true)}>
        <CustomText style={styles.HeaderText}>{`Selected segment: ${userCurrentSegment?.segmentName || 'NOT SELECTED'} `}</CustomText>
      </CustomTouchableOpacity>

      <SwipeModal
        showHeader={false}
        isVisible={segmentSelectionVisible}
        onModalHide={onModalHide}
        onBackdropPress={onModalHide}
        containerStyle={styles.SwipeModalContainer}
        tag={'CleverTapNativeDisplay'}
      >
        <View style={styles.ModalContainer}>
          <CustomText style={styles.SegmentHeader}>{'Select segment'}</CustomText>
          {displaySegments.map((segment) => (
            <CustomTouchableOpacity
              key={segment.segmentKey}
              onPress={() => onSegmentSelected(segment)}
              style={styles.SegmentItemContainer}
            >
              <CustomText style={styles.SegmentItemLabel}>{segment.segmentName} - {segment.segmentKey}</CustomText>
            </CustomTouchableOpacity>
          ))}
        </View>
      </SwipeModal>
    </>
  )
})
