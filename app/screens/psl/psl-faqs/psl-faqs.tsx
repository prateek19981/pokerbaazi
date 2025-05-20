import { CustomFastText, CustomScrollView, CustomView, Icon } from '@components'
import { colors } from '@theme'
import React, { useState } from 'react'
import Accordion from 'react-native-collapsible/Accordion'
import { styles } from './psl-faqs.styles'
import { useStores } from '@models'
import { observer } from 'mobx-react-lite'
import { pslConfig } from '../../../models/app-static-config/psl-config'
import { ScreenHeader } from '@baazi-games/poker-shots/app/components'

interface FaqType {
  id: number
  title: string
  content: string
}

export const PSLFaqs: React.FC = observer(() => {
  const [activeSections, setActiveSections] = useState<Array<number>>([])

  const store = useStores()
  const pslFaqs = store.AppStaticConfigStore.pslConfig?.pslFaqs ?? pslConfig.pslFaqs

  const updateSections = (indexes: number[]): void => {
    setActiveSections(indexes)
  }

  const renderHeader = (section: FaqType, index: number, isActive: boolean): React.JSX.Element => {
    const borderBottomWidth = isActive || index === pslFaqs.length - 1 ? 0 : 1
    const transformStyle = { transform: [{ rotate: `${isActive ? -90 : 90}deg` }] }
    return (
      <CustomView style={[styles.QuestionContainer, { borderBottomWidth }]}>
        <CustomFastText style={styles.QuestionText}>{section?.title}</CustomFastText>
        <Icon name={'more-arrow'} style={[styles.ExpandIcon, transformStyle]} size={12} color={colors.palette.grey646} />
      </CustomView>
    )
  }

  const renderContent = (section: FaqType, index: number, isActive: boolean): React.JSX.Element => {
    const borderBottomWidth = isActive && index !== pslFaqs.length - 1 ? 1 : 0
    const content = section?.content?.replaceAll('{newLine}', '\n') ?? ''
    return (
      <CustomView style={[styles.AnswerContainer, { borderBottomWidth }]}>
        <CustomFastText style={styles.AnswerText}>{content}</CustomFastText>
      </CustomView>
    )
  }

  return (
    <CustomView style={styles.Container}>
      <ScreenHeader title='Frequently Asked Question'/>
      <CustomScrollView style={styles.ScrollView} contentContainerStyle={styles.ScrollContainer}>
        <CustomView style={styles.FaqWrapper}>
          <Accordion
            sections={pslFaqs}
            activeSections={activeSections}
            renderHeader={renderHeader}
            renderContent={renderContent}
            onChange={updateSections}
            underlayColor={'transparent'}
            sectionContainerStyle={styles.SectionContainerStyle}
            renderAsFlatList={false}
          />
        </CustomView>
      </CustomScrollView>
    </CustomView>
  )
})
