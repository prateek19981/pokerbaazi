import React, { useCallback, useState, useRef, memo } from 'react'
import { CustomFastText, CustomView, Icon } from '@components'
import { styles } from './missions-faq-tab.styles'
import { palette } from '@theme'
import Accordion from 'react-native-collapsible/Accordion'
import { ScrollView } from 'react-native'
import { useStores } from '@models'
import { TRACK_EVENTS, trackEventCleverTap } from '@utils'

export const MissionsFaqTab = memo(() => {
  const [activeSections, setActiveSections] = useState([])
  const store = useStores()
  const { faq = [] } = store.AppStaticConfigStore?.missionsConfig || {}

  const _renderHeader = useCallback((section: any, index: number, isActive: boolean) => {
    const transformStyle = { transform: [{ rotate: `${isActive ? -90 : 90}deg` }] }
    return (
      <CustomView key={index} style={styles.QuestionContainer}>
        <CustomFastText style={styles.QuestionText}>{section?.title}</CustomFastText>
        <Icon name={'more-arrow'} style={[styles.ExpandIcon, transformStyle]} size={16} color={palette.white}/>
      </CustomView>
    )
  }, [])

  const _renderContent = useCallback((section: any) => {
    return (
      <CustomView style={styles.AnswerContainer}>
        <CustomFastText style={styles.AnswerText}>{section?.content}</CustomFastText>
      </CustomView>
    )
  }, [])

  const _updateSections = useRef((indexes: number[]) => {
    if (indexes.length) {
      trackEventCleverTap(TRACK_EVENTS.MISSIONS_FAQ_CLICKED, store.AuthStore, {
        FAQ_name: faq[indexes[0]]?.title,
        FAQ_number: indexes[0] + 1
      }, true)
    }
    setActiveSections(indexes)
  }).current

  return (
    <ScrollView showsVerticalScrollIndicator={false} style={styles.FAQContainer}>
      <Accordion
        sections={faq}
        activeSections={activeSections}
        renderHeader={_renderHeader}
        renderContent={_renderContent}
        onChange={_updateSections}
        underlayColor={'transparent'}
        sectionContainerStyle={styles.SectionContainerStyle}
        renderAsFlatList={false}
      />
    </ScrollView>
  )
})
