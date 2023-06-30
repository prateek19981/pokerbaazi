import React, { useCallback, useState } from 'react'
import { CustomText, CustomView, Icon } from '@components'
import { makeStyles } from './missions-faq-tab.styles'
import { palette, useTheme } from '@theme'
import Accordion from 'react-native-collapsible/Accordion'
import { ScrollView } from 'react-native'
import { useStores } from '@models'
import { TRACK_EVENTS, trackEventCleverTap } from '@utils'

export const MissionsFaqTab = () => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const [activeSections, setActiveSections] = useState([])
  const store = useStores()
  const { missionsConfig } = store.AppStaticConfigStore

  const _renderHeader = useCallback((section, index: number, isActive: boolean) => {
    const transformStyle = { transform: [{ rotate: `${isActive ? -90 : 90}deg` }] }
    return (
      <CustomView style={styles.QuestionContainer}>
        <CustomText style={styles.QuestionText}>{section.title}</CustomText>
        <Icon name={'more-arrow'} style={[styles.ExpandIcon, transformStyle]} size={16} color={isDark ? palette.white : palette.blue04}/>
      </CustomView>
    )
  }, [isDark])

  const _renderContent = useCallback((section) => {
    return (
      <CustomView style={styles.AnswerContainer}>
        <CustomText style={styles.AnswerText}>{section.content}</CustomText>
      </CustomView>
    )
  }, [isDark])

  const _updateSections = (indexes: number[]) => {
    if (indexes.length) {
      trackEventCleverTap(TRACK_EVENTS.MISSIONS_FAQ_CLICKED, store.AuthStore, {
        FAQ_name: missionsConfig.faq[indexes[0]].title,
        FAQ_number: indexes[0] + 1
      }, true)
    }
    setActiveSections(indexes)
  }

  return (
    <ScrollView showsVerticalScrollIndicator={false} style={styles.FAQContainer}>
      <Accordion
        sections={missionsConfig.faq}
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
}
