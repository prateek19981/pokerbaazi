import React, { useCallback, useState } from 'react'
import { View, ScrollView } from 'react-native'
import { observer } from 'mobx-react-lite'
import Accordion from 'react-native-collapsible/Accordion'

import { CustomFastText, CustomText, Icon, CustomYoutubeIframe, CustomTouchableOpacity } from '@components'
import {  TRACK_EVENTS, trackEventCleverTap } from '@utils'
import { palette, useTheme } from '@theme'
import { useStores } from '@models'
import { Logger } from '@services'

import { makeStyles } from './splash-the-pot-faq.styles'

type FaqVideoComponentProps = {
  videoId: string
}

type SectionType = {
  title: string
  content: string
}

const FaqVideoComponent: React.FC<FaqVideoComponentProps> = (props) => {
  const { videoId } = props
  const { colors } = useTheme()
  const styles = makeStyles(colors)
  const [onVideoError, setOnVideoError] = useState(false)
  const [loaded, setLoaded] = useState(false)

  const title = 'SplashThePOT'

  const onErrorCustom = (): void => {
    setOnVideoError(true)
  }

  const onVideoReload = (): void => {
    setOnVideoError(false)
  }

  const onChangeState = (): void => {
    setLoaded(true)
  }

  console.log('FaqVideoComponent', videoId, onVideoError)

  return (
    <View style={styles.VideoContainer}>
      {onVideoError
        ? (
          <View style={styles.VideoErrorContainer}>
            <CustomTouchableOpacity style={styles.ButtonContainer} onPress={onVideoReload}>
              <CustomText style={styles.ButtonText}>Reload</CustomText>
            </CustomTouchableOpacity>
          </View>
        )
        : videoId
          ? (
            <>
              <CustomYoutubeIframe
                title={title}
                videoId={videoId}
                play={true}
                mute={true}
                onErrorCustom={onErrorCustom}
                onChangeStateCustom={onChangeState}
                height={'100%'}
                width={'100%'}
              />
              {loaded ? null : <View style={styles.VideoLoading}/>}
            </>
          )
          : null}
    </View>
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

  const renderHeader = useCallback((section: SectionType, index: number, isActive: boolean) => {
    const borderBottomWidth = isActive || index === faqConfig?.faqs?.length - 1 ? 0 : 1
    const transformStyle = { transform: [{ rotate: `${isActive ? -90 : 90}deg` }] }
    return (
      <View style={[styles.QuestionContainer, { borderBottomWidth }]}>
        <CustomFastText style={styles.QuestionText}>{section.title}</CustomFastText>
        <Icon name={'more-arrow'} style={[styles.ExpandIcon, transformStyle]} size={16} color={palette.black80} />
      </View>
    )
  }, [faqConfig?.faqs?.length, styles.ExpandIcon, styles.QuestionContainer, styles.QuestionText])

  const renderContent = useCallback((section: SectionType, index: number, isActive: boolean) => {
    const borderBottomWidth = isActive && index !== faqConfig?.faqs?.length - 1 ? 1 : 0
    return (
      <View style={[styles.AnswerContainer, { borderBottomWidth }]}>
        <CustomFastText style={styles.AnswerText}>{section.content}</CustomFastText>
      </View>
    )
  }, [faqConfig?.faqs?.length, styles.AnswerContainer, styles.AnswerText])

  const updateSections = (indexes: number[]): void => {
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
        <FaqVideoComponent videoId={videoId} />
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
