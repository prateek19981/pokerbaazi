import React, { useCallback, useState } from 'react'
import { observer } from 'mobx-react-lite'
import Accordion from 'react-native-collapsible/Accordion'
import { palette, useTheme } from '@theme'
import { useStores } from '@models'
import { makeStyles } from './splash-the-pot-faq.styles'
import { View, ScrollView } from 'react-native'
import { CustomFastText, CustomText, Icon, CustomYoutubeIframe, CustomTouchableOpacity } from '@components'
import { TRACK_EVENTS, trackEventCleverTap } from '@utils'
import { Logger } from '@services'

const FaqVideoComponent = (props) => {
  const { styles, videoId } = props
  const [onVideoError, setOnVideoError] = useState(false)

  const title = 'SplashThePOT'

  const onErrorCustom = () => {
    setOnVideoError(true)
  }

  const onVideoReload = () => {
    setOnVideoError(false)
  }

  return (
    <>
      {onVideoError
        ? (
          <View style={styles.VideoErrorContainer}>
            <View style={styles.VideoError}>
              <CustomTouchableOpacity style={styles.ButtonContainer} onPress={onVideoReload}>
                <CustomText style={styles.ButtonText}>Reload</CustomText>
              </CustomTouchableOpacity>
            </View>
          </View>
        )
        : videoId
          ? (
            <CustomYoutubeIframe title={title} videoId={videoId} play={true} mute={true} onErrorCustom={onErrorCustom} />
          )
          : null}
    </>
  )
}

export const SplashThePotFaq = observer(() => {
  const { colors } = useTheme()
  const styles = makeStyles(colors)
  const store = useStores()
  const [activeSections, setActiveSections] = useState<Array<number>>([])
  const { isSplashV2Enabled } = store.AppStaticConfigStore?.splashThePotV2Config || {}

  const faqConfig = isSplashV2Enabled ? store.AppStaticConfigStore?.splashThePotV2Config : store.AppStaticConfigStore?.splashThePotConfig

  const videoId = faqConfig.faqVideoId

  const renderHeader = useCallback((section: ObjectType, index: number, isActive: boolean) => {
    const borderBottomWidth = isActive || index === faqConfig?.faqs?.length - 1 ? 0 : 1
    const transformStyle = { transform: [{ rotate: `${isActive ? -90 : 90}deg` }] }
    return (
      <View style={[styles.QuestionContainer, { borderBottomWidth }]}>
        <CustomFastText style={styles.QuestionText}>{section.title}</CustomFastText>
        <Icon name={'more-arrow'} style={[styles.ExpandIcon, transformStyle]} size={16} color={palette.black80}/>
      </View>
    )
  }, [faqConfig])

  const renderContent = useCallback((section: ObjectType, index: number, isActive: boolean) => {
    const borderBottomWidth = isActive && index !== faqConfig?.faqs?.length - 1 ? 1 : 0
    return (
      <View style={[styles.AnswerContainer, { borderBottomWidth }]}>
        <CustomFastText style={styles.AnswerText}>{section.content}</CustomFastText>
      </View>
    )
  }, [faqConfig])

  const updateSections = (indexes: number[]) => {
    try {
      if (indexes.length) {
        const question = faqConfig?.faqs?.[indexes[0]]?.title
        if (question) {
          const params = { question, question_number: indexes[0] + 1 }
          trackEventCleverTap(TRACK_EVENTS.STP_FAQ_CLICKED, store.AuthStore, params)
        }
      }
    } catch (error) {
      Logger.error(`Error in FAQ title tracking - ${error}`, error)
    }
    setActiveSections(indexes)
  }

  if (!faqConfig?.faqs?.length) {
    return null
  }

  return (
    <>
      <ScrollView style={styles.FAQContainer} showsVerticalScrollIndicator={false}>
        <FaqVideoComponent styles={styles} videoId={videoId} />
        <View style={styles.TitleContainer}>
          <CustomText style={styles.TitleText}>Frequently Asked Questions</CustomText>
        </View>
        <Accordion
          sections={faqConfig.faqs}
          activeSections={activeSections}
          renderHeader={renderHeader}
          renderContent={renderContent}
          onChange={updateSections}
          underlayColor={'transparent'}
          sectionContainerStyle={styles.SectionContainerStyle}
          renderAsFlatList={false}
        />
      </ScrollView>
    </>
  )
})
