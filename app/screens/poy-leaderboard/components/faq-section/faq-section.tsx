import { CustomFastText, CustomText, CustomView, Icon } from '@components'
import { useTheme } from '@theme'
import React, { useState } from 'react'
import Accordion from 'react-native-collapsible/Accordion'
import { makeStyles } from './faq-section.style'

interface IFaqItem {
  title: string
  content: string
}
interface FaqSectionProps {
  poyLeaderBoardFaq: IFaqItem[]
}
export const FaqSection: React.FC<FaqSectionProps> = ({ poyLeaderBoardFaq }) => {
  const [activeSections, setActiveSections] = useState<Array<number>>([])
  const { colors } = useTheme()
  const styles = makeStyles(colors)

  const renderHeader = (section: IFaqItem, index: number, isActive: boolean): React.JSX.Element => {
    const borderBottomWidth = isActive || index === poyLeaderBoardFaq.length - 1 ? 0 : 1
    const transformStyle = { transform: [{ rotate: `${isActive ? -90 : 90}deg` }] }
    return (
      <CustomView style={[styles.QuestionContainer, { borderBottomWidth }]}>
        <CustomText style={styles.QuestionText}>{section?.title || ''}</CustomText>
        <Icon name={'more-arrow'} style={[styles.ExpandIcon, transformStyle]} size={12} color={colors.palette.grey646} />
      </CustomView>
    )
  }

  const renderContent = (section: IFaqItem, index: number, isActive: boolean): React.JSX.Element => {
    const borderBottomWidth = isActive && index !== poyLeaderBoardFaq.length - 1 ? 1 : 0
    return (
      <CustomView style={[styles.AnswerContainer, { borderBottomWidth }]}>
        <CustomFastText style={styles.AnswerText}>{section.content || ''}</CustomFastText>
      </CustomView>
    )
  }
  const updateSections = (indexes: number[]): void => {
    setActiveSections(indexes)
  }
  return (
    <CustomView style={styles.FAQContainer}>
      <CustomView style={styles.TitleContainer}>
        <CustomText style={styles.TitleText}>FAQs</CustomText>
      </CustomView>
      <CustomView style={styles.FaqWrapper}>
        <Accordion
          sections={poyLeaderBoardFaq}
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
