import { CustomFastText, Icon } from '@components'
import { palette } from '@theme'
import React, { JSX, useCallback, useMemo, useState } from 'react'
import { View } from 'react-native'
import Accordion from 'react-native-collapsible/Accordion'
import { styles } from './m-site-terms.styles'

export interface MSiteTextProps {
  body: any
  section: any
}

export const MSiteTerms = (props: MSiteTextProps): JSX.Element | null => {
  const { body, section } = props

  const termsConfig = useMemo(() => section?.termsConfig || {}, [section])

  const [activeSections, setActiveSections] = useState<number[]>([])

  const renderHeader = useCallback((currentSection: ObjectType, index: number, isActive: boolean) => {
    const borderBottomWidth = isActive || index === termsConfig?.terms?.length - 1 ? 0 : 1
    const transformStyle = { transform: [{ rotate: `${isActive ? -90 : 90}deg` }] }
    return (
      <View style={[styles.QuestionContainer, { borderBottomWidth }]}>
        <CustomFastText style={styles.QuestionText}>{(currentSection.title) as string}</CustomFastText>
        <Icon name={'more-arrow'} style={[styles.ExpandIcon, transformStyle]} size={16} color={palette.blue04} />
      </View>
    )
  }, [termsConfig])

  const renderContent = useCallback((currentSection: ObjectType, index: number, isActive: boolean) => {
    const borderBottomWidth = isActive && index !== termsConfig?.terms?.length - 1 ? 1 : 0
    return (
      <View style={[styles.AnswerContainer, { borderBottomWidth }]}>
        <CustomFastText style={styles.AnswerText}>{(currentSection.content) as string}</CustomFastText>
      </View>
    )
  }, [termsConfig])

  if (!termsConfig?.terms?.length) {
    return null
  }

  return (
    <View style={[styles.BodyTextContainer, body.bodyTextContainerStyle]}>
      {body?.headerText ? <CustomFastText style={[styles.HeaderText, body.headerTextStyle]}>{body.headerText}</CustomFastText> : null}
      {body?.bodyText ? <CustomFastText style={[styles.BodyText, body.bodyTextStyle]}>{body.bodyText}</CustomFastText> : null}
      <View style={styles.TermsContainer}>
        <Accordion
          sections={termsConfig.terms}
          activeSections={activeSections}
          renderHeader={renderHeader}
          renderContent={renderContent}
          onChange={setActiveSections}
          underlayColor={'transparent'}
          sectionContainerStyle={styles.SectionContainerStyle}
          renderAsFlatList={false}
        />
      </View>
    </View>
  )
}
