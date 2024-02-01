import React, { useCallback, useRef, useState } from 'react'
import { View } from 'react-native'
import { observer } from 'mobx-react-lite'
import { useNavigation } from '@react-navigation/native'
import Accordion from 'react-native-collapsible/Accordion'

import { CustomFastText, CustomTouchableOpacity, Icon } from '@components'
import { deeplinkNavigate, REDIRECTION_TYPE, TRACK_EVENTS, trackEventCleverTap } from '@utils'
import { palette, useTheme } from '@theme'
import { useStores } from '@models'
import { ErrorHandler } from '@services'

import { makeStyles } from './home-screen-faq.styles'

interface HomeScreenFaqProps {
  faqConfig?: Record<string, any>
  faqEventName?: string
}

export const HomeScreenFaq: React.FunctionComponent<HomeScreenFaqProps> = observer((props: HomeScreenFaqProps) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const store = useStores()
  const navigation = useNavigation()
  const [activeSections, setActiveSections] = useState([])

  const { faqConfig = store.AppStaticConfigStore?.homeFaqConfig, faqEventName = TRACK_EVENTS.FAQ_CLICKED } = props

  const openChatBot = useRef(() => {
    trackEventCleverTap(TRACK_EVENTS.CHAT_WITH_US_SUPPORT_BUTTON_CLICKED, store.AuthStore)
    deeplinkNavigate(navigation, { redirectionType: REDIRECTION_TYPE.CHAT_BOT }, store)
  }).current

  const renderHeader = useCallback((section:ObjectType, index: number, isActive: boolean) => {
    const borderBottomWidth = isActive || index === faqConfig?.faq?.length - 1 ? 0 : 1
    const transformStyle = { transform: [{ rotate: `${isActive ? -90 : 90}deg` }] }
    return (
      <View style={[styles.QuestionContainer, { borderBottomWidth }]}>
        <CustomFastText style={styles.QuestionText}>{section.title}</CustomFastText>
        <Icon name={'more-arrow'} style={[styles.ExpandIcon, transformStyle]} size={16} color={isDark ? palette.white : palette.blue04}/>
      </View>
    )
  }, [isDark, faqConfig])

  const renderContent = useCallback((section: ObjectType, index: number, isActive: boolean) => {
    const borderBottomWidth = isActive && index !== faqConfig?.faq?.length - 1 ? 1 : 0
    return (
      <View style={[styles.AnswerContainer, { borderBottomWidth }]}>
        <CustomFastText style={styles.AnswerText}>{section.content}</CustomFastText>
      </View>
    )
  }, [isDark, faqConfig])

  const updateSections = (indexes: number[]) => {
    try {
      if (indexes.length) {
        const question = faqConfig?.faq?.[indexes[0]]?.title
        if (question) {
          const params = { question, question_number: indexes[0] + 1 }
          trackEventCleverTap(faqEventName, store.AuthStore, params)
        }
      }
    } catch (error) {
      ErrorHandler.log(`Error in FAQ title tracking - ${error}`)
    }
    setActiveSections(indexes)
  }

  if (!faqConfig?.faq?.length) {
    return null
  }

  return (
    <>
      <View style={styles.FAQContainer}>
        <Accordion
          sections={faqConfig.faq}
          activeSections={activeSections}
          renderHeader={renderHeader}
          renderContent={renderContent}
          onChange={updateSections}
          underlayColor={'transparent'}
          sectionContainerStyle={styles.SectionContainerStyle}
          renderAsFlatList={false}
        />
      </View>
      {
        faqConfig.showChatButton ? (
          <View style={styles.FAQFooterContainer}>
            <CustomFastText style={styles.ChatHelperText}>Still Need Help?</CustomFastText>
            <CustomTouchableOpacity style={styles.ChatButton} onPress={openChatBot}>
              <Icon name={'more-help'} size={18} color={colors.palette.white} />
              <CustomFastText style={styles.ChatText}>CHAT WITH US</CustomFastText>
            </CustomTouchableOpacity>
          </View>
        ) : null
      }
    </>
  )
})
