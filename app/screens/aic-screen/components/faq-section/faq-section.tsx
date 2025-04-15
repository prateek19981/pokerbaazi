import { CustomFastText, CustomView, Icon } from '@components'
import { colors } from '@theme'
import React, { useState } from 'react'
import Accordion from 'react-native-collapsible/Accordion'
import { styles } from './faq-section.style'
import { TRACK_EVENTS, trackEventCleverTap } from '@utils'
import { StoreRef, useStores } from '@models'
import { aicConfig } from '../../../../models/app-static-config/aic-config'
import { observer } from 'mobx-react-lite'

export const FaqSection: React.FC = observer(() => {
  const [activeSections, setActiveSections] = useState<Array<number>>([])

  const store = useStores()

  const aicFaqs = store.AppStaticConfigStore.aicConfig?.aicFaqs || aicConfig.aicFaqs

  const updateSections = (indexes: number[]): void => {
    if (indexes.length) trackEventCleverTap(TRACK_EVENTS.AIC_FAQ_CLICKED, StoreRef.store.AuthStore, { faq_series: indexes[0] + 1 })
    setActiveSections(indexes)
  }

  const renderHeader = (section: ObjectType, index: number, isActive: boolean): React.JSX.Element => {
    const borderBottomWidth = isActive || index === aicFaqs.length - 1 ? 0 : 1
    const transformStyle = { transform: [{ rotate: `${isActive ? -90 : 90}deg` }] }
    return (
      <CustomView style={[styles.QuestionContainer, { borderBottomWidth }]}>
        <CustomFastText style={styles.QuestionText}>{section.title}</CustomFastText>
        <Icon name={'more-arrow'} style={[styles.ExpandIcon, transformStyle]} size={12} color={colors.palette.grey646} />
      </CustomView>
    )
  }

  const renderContent = (section: ObjectType, index: number, isActive: boolean): React.JSX.Element => {
    const borderBottomWidth = isActive && index !== aicFaqs.length - 1 ? 1 : 0
    return (
      <CustomView style={[styles.AnswerContainer, { borderBottomWidth }]}>
        <CustomFastText style={styles.AnswerText}>{section.content}</CustomFastText>
      </CustomView>
    )
  }

  return (
    <CustomView style={styles.FAQContainer}>
      <CustomView style={styles.FaqWrapper}>
        <Accordion
          sections={aicFaqs}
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
})
