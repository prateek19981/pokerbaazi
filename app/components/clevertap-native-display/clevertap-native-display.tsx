import React, { useState, useEffect, useRef } from 'react'
import { View, ScrollView } from 'react-native'
import { observer } from 'mobx-react-lite'

import { CleverTap } from '@services'
import { useTheme } from '@theme'
import { useStores } from '@models'

import { CustomText, CustomTouchableOpacity } from '../custom-native-components'
import { SwipeModal } from '@baazi-games/rn-components-swipe-modal'

import { makeStyles } from './clevertap-native-display.styles'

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
    store.AppStaticConfigStore.fetchAppStaticConfig(false, segment.segmentKey)
    onModalHide()
  }).current

  const getNativeDisplayData = async () => {
    const response = await CleverTap.getCTUserSegment()
    store.AppStaticConfigStore.fetchAppStaticConfig(false, response)
    setNativeKV(response)
  }

  useEffect(() => {
    if (segmentSelectionVisible) {
      getNativeDisplayData()
      store.AppConfigStore.fetchAllSegments()
    }
  }, [segmentSelectionVisible])

  return (
    <>
      <CustomTouchableOpacity onPress={getNativeDisplayData}>
        <CustomText style={styles.HeaderText}>{`Native text: ${JSON.stringify(nativeKV) || 'NOT FOUND'} `}</CustomText>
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
          <ScrollView nestedScrollEnabled={true} >
            {displaySegments.map((segment, index) => (
              <CustomTouchableOpacity
                key={`${segment.segmentKey}-${index}`}
                onPress={() => onSegmentSelected(segment)}
                style={styles.SegmentItemContainer}
              >
                <CustomText style={styles.SegmentItemLabel}>{segment.segmentName} - {segment.segmentKey}</CustomText>
              </CustomTouchableOpacity>
            ))}
          </ScrollView>
        </View>
      </SwipeModal>
    </>
  )
})
