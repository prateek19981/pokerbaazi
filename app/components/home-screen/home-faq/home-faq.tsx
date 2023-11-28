import React, { useCallback, useRef, useState } from 'react'
import { View } from 'react-native'
import { observer } from 'mobx-react-lite'
import { useNavigation } from '@react-navigation/native'
import Accordion from 'react-native-collapsible/Accordion'

import { CustomPressable, CustomText, Icon } from '@components'
import { deeplinkNavigate, trackEventCleverTap, TRACK_EVENTS, REDIRECTION_TYPE } from '@utils'
import { palette, useTheme } from '@theme'
import { useStores } from '@models'
import { ErrorHandler } from '@services'

import { makeStyles } from './home-faq.styles'

interface HomeFAQProps {

}

export const HomeFAQ: React.FunctionComponent<HomeFAQProps> = observer(() => {

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const store = useStores()
  const navigation = useNavigation()

  const { homeFaqConfig } = store.AppStaticConfigStore

  const [activeSections, setActiveSections] = useState([])

  const openChatBot = useRef(() => {
    trackEventCleverTap(TRACK_EVENTS.CHAT_WITH_US_SUPPORT_BUTTON_CLICKED, store.AuthStore)
    deeplinkNavigate(navigation, { redirectionType: REDIRECTION_TYPE.CHAT_BOT }, store)
  }).current

  const _renderHeader = useCallback((section, index: number, isActive: boolean) => {
    const borderBottomWidth = isActive || index === homeFaqConfig?.faq?.length - 1 ? 0 : 1
    const transformStyle = { transform: [{ rotate: `${isActive ? -90 : 90}deg` }] }
    return (
      <View style={[styles.QuestionContainer, { borderBottomWidth }]}>
        <CustomText style={styles.QuestionText}>{section.title}</CustomText>
        <Icon name={'more-arrow'} style={[styles.ExpandIcon, transformStyle]} size={16} color={isDark ? palette.white : palette.blue04}/>
      </View>
    )
  }, [isDark])

  const _renderContent = useCallback((section, index: number, isActive: boolean) => {
    const borderBottomWidth = isActive && index !== homeFaqConfig?.faq?.length - 1 ? 1 : 0
    return (
      <View style={[styles.AnswerContainer, { borderBottomWidth }]}>
        <CustomText style={styles.AnswerText}>{section.content}</CustomText>
      </View>
    )
  }, [isDark])

  const _updateSections = (indexes: number[]) => {
    try {
      if (indexes.length) {
        const question = homeFaqConfig?.faq?.[indexes[0]]?.title
        if (question) {
          const params = { question, question_number: indexes[0] + 1 }
          trackEventCleverTap(TRACK_EVENTS.FAQ_CLICKED, store.AuthStore, params)
        }
      }
    } catch (error) {
      ErrorHandler.log(`Error in FAQ title tracking - ${error}`)
    }
    setActiveSections(indexes)
  }

  if (!homeFaqConfig?.faq?.length) {
    return null
  }

  return (
    <>
      <View style={styles.FAQContainer}>
        <Accordion
          sections={homeFaqConfig.faq}
          activeSections={activeSections}
          renderHeader={_renderHeader}
          renderContent={_renderContent}
          onChange={_updateSections}
          underlayColor={'transparent'}
          sectionContainerStyle={styles.SectionContainerStyle}
          renderAsFlatList={false}
        />
      </View>
      {
        homeFaqConfig.showChatButton ? (
          <View style={styles.FAQFooterContainer}>
            <CustomText style={styles.ChatHelperText}>Still Need Help?</CustomText>
            <CustomPressable useRn={true} style={styles.ChatButton} onPress={openChatBot}>
              <Icon name={'more-help'} size={18} color={colors.palette.white} />
              <CustomText style={styles.ChatText}>CHAT WITH US</CustomText>
            </CustomPressable>
          </View>
        ) : null
      }
    </>
  )
})
