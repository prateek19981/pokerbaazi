import React, { useState, useEffect, useRef } from 'react'
import { View } from 'react-native'
import { observer } from 'mobx-react-lite'

import { CleverTapNativeDisplayService } from '@services'
import { useTheme } from '@theme'
import { useStores } from '@models'

import { CustomText, CustomTouchableOpacity } from '../custom-native-components'
import { SwipeModal } from '../swipe-modal'

import { makeStyles } from './clevertap-native-display.styles'

export const ClevertapNativeDisplay = observer(() => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const store = useStores()

  const { displaySegments, userCurrentSegment } = store.AppConfigStore

  const [nativeKV, setNativeKV] = useState('')
  const [segmentSelectionVisible, setSegmentSelectionVisible] = useState(false)

  const onModalHide = () => {
    setSegmentSelectionVisible(false)
  }

  const onSegmentSelected = useRef((segment) => {
    store.AppStaticConfigStore.fetchAppStaticConfig(segment.segmentKey)
    onModalHide()
  }).current

  const getNativeDisplayData = useRef(async () => {
    const response = await CleverTapNativeDisplayService.getClevertapDisplayUnits()
    setNativeKV(JSON.stringify(response?.custom_kv))
  }).current

  useEffect(() => {
    getNativeDisplayData()
    store.AppConfigStore.fetchAllSegments()
  }, [])

  return (
    <>
      <CustomTouchableOpacity onPress={getNativeDisplayData}>
        <CustomText style={styles.HeaderText}>{`Native text: ${nativeKV || 'NOT FOUND'} `}</CustomText>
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
