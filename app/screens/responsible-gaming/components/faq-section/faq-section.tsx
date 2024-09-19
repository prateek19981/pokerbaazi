import { CustomFastText, CustomText, CustomView, Icon } from '@components'
import { RESPONSIBLE_GAMING_FAQ } from '@constants'
import { colors } from '@theme'
import React, { useState } from 'react'
import Accordion from 'react-native-collapsible/Accordion'
import { styles } from './faq-section.style'
import { TRACK_EVENTS, trackEventCleverTap } from '@utils'
import { StoreRef } from '@models'

const responsibleGamingFaq = RESPONSIBLE_GAMING_FAQ

const renderHeader = (section: ObjectType, index: number, isActive: boolean): React.JSX.Element => {
  const borderBottomWidth = isActive || index === responsibleGamingFaq.length - 1 ? 0 : 1
  const transformStyle = { transform: [{ rotate: `${isActive ? -90 : 90}deg` }] }
  return (
    <CustomView style={[styles.QuestionContainer, { borderBottomWidth }]}>
      <CustomFastText style={styles.QuestionText}>{section.title}</CustomFastText>
      <Icon name={'more-arrow'} style={[styles.ExpandIcon, transformStyle]} size={12} color={colors.palette.grey646} />
    </CustomView>
  )
}

const renderContent = (section: ObjectType, index: number, isActive: boolean): React.JSX.Element => {
  const borderBottomWidth = isActive && index !== responsibleGamingFaq.length - 1 ? 1 : 0
  return (
    <CustomView style={[styles.AnswerContainer, { borderBottomWidth }]}>
      <CustomFastText style={styles.AnswerText}>{section.content}</CustomFastText>
    </CustomView>
  )
}

export const FaqSection: React.FC = () => {
  const [activeSections, setActiveSections] = useState<Array<number>>([])
  const updateSections = (indexes: number[]): void => {
    if (indexes.length) trackEventCleverTap(TRACK_EVENTS.RG_FAQ_CLICKED, StoreRef.store.AuthStore, { number: indexes[0] + 1 })
    setActiveSections(indexes)
  }
  return (
    <CustomView style={styles.FAQContainer}>
      <CustomView style={styles.TitleContainer}>
        <CustomText style={styles.TitleText}>FAQs</CustomText>
      </CustomView>
      <CustomView style={styles.FaqWrapper}>
        <Accordion
          sections={responsibleGamingFaq}
          activeSections={activeSections}
          renderHeader={renderHeader}
          renderContent={renderContent}
          onChange={updateSections}
          underlayColor={'transparent'}
          sectionContainerStyle={styles.SectionContainerStyle}
          renderAsFlatList={false}
        />
      </CustomView>
    </CustomView>
  )
}
