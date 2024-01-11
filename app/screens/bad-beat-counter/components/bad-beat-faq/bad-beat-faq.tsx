import React, { memo, useCallback, useEffect, useMemo, useState } from 'react'
import { View } from 'react-native'

import { useStores } from '@models'

import { styles } from './bad-beat-faq.styles'
import { CustomText, CustomTouchableOpacity, Icon } from '@components'
import { colors } from '@theme'

import Accordion from 'react-native-collapsible/Accordion'
import { translate } from '@translate'
import { TRACK_EVENTS, trackEventCleverTapWithJustExtraParams } from '@utils'

interface BadBeatFaqProps {
  activeIndex: number
}

export const BadBeatFaq: React.FC<BadBeatFaqProps> = memo(({ activeIndex }) => {
  const store = useStores()
  const { badBeatCounterFaq } = store.AppStaticConfigStore.badBeatCounterConfig
  const [activeAccordionIndex, setActiveAccordionIndex] = useState(-1)

  useEffect(() => {
    setActiveAccordionIndex(activeIndex)
  }, [activeIndex])

  const activeSections = useMemo(() => {
    const index = badBeatCounterFaq.findIndex((faq) => faq.id === activeAccordionIndex)
    return index >= 0 ? [index] : []
  }, [activeAccordionIndex])

  const handleOpenSchedule = (index: number) => {
    if (index === activeAccordionIndex) {
      setActiveAccordionIndex(-1)
    } else {
      setActiveAccordionIndex(index)
    }
  }

  const _renderHeader = useCallback(
    (section: any, index: number, isActive: boolean) => {
      const transformStyle = { transform: [{ rotate: `${!isActive ? 180 : 0}deg` }] }
      return (
        <CustomTouchableOpacity activeOpacity={0.8} onPress={() => handleOpenSchedule(index)}>
          <View style={styles.QuestionContainer}>
            <CustomText style={styles.QuestionText}>{section.title}</CustomText>
            <Icon name="table-arrow-up" style={[styles.ExpandIcon, transformStyle]} size={16} color={colors.palette.white}></Icon>
          </View>
        </CustomTouchableOpacity>
      )
    },
    [activeSections],
  )

  const renderItem = useCallback((item) => {
    trackEventCleverTapWithJustExtraParams(TRACK_EVENTS.BAD_BEAT_FAQ_CLICKED, store.AuthStore, { question_number: item.id + 1 }, true, false)
    return (
      <View key={item.id}>
        <CustomText style={styles.FaqContent}>{item.content}</CustomText>
      </View>
    )
  }, [])

  const _renderContent = useCallback(
    (faq: any) => {
      if (activeAccordionIndex !== faq.id) return null
      return <View style={styles.AnswerContainer}>{renderItem(faq)}</View>
    },
    [activeSections],
  )

  return (
    <>
      <View style={styles.Divider} />
      <CustomText style={styles.FaqHeading}>{translate('badBeatCounter.FAQTitle')}</CustomText>
      <Accordion
        sections={badBeatCounterFaq}
        activeSections={activeSections}
        renderHeader={_renderHeader}
        renderContent={_renderContent}
        onChange={() => null}
        underlayColor={'transparent'}
        renderAsFlatList={false}
      />
    </>
  )
})
