import React, { useRef, useState } from 'react'
import Accordion from 'react-native-collapsible/Accordion'
import { View } from 'react-native'
import { CustomPressable, CustomText } from '@components'
import { Icon, palette, useTheme } from '@theme'
import { makeStyles } from './home-faq.styles'
import { useStores } from '@models'
import { observer } from 'mobx-react-lite'
import { deeplinkNavigate } from '@utils'
import { useNavigation } from '@react-navigation/native'

interface HomeFAQProps {

}

export const HomeFAQ: React.FunctionComponent<HomeFAQProps> = observer((props) => {

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const store = useStores()
  const navigation = useNavigation()

  const { homeFaqConfig } = store.AppStaticConfigStore

  const [activeSections, setActiveSections] = useState([])

  const openChatBot = useRef(() => {
    deeplinkNavigate(navigation, { redirectionType: 'CHAT_BOT' }, store)
  }).current

  const _renderHeader = useRef((section, index: number, isActive: boolean) => {
    const borderBottomWidth = isActive || index === homeFaqConfig?.faq?.length - 1 ? 0 : 1
    const transformStyle = { transform: [{ rotate: `${isActive ? -90 : 90}deg` }] }
    return (
      <View style={[styles.QuestionContainer, { borderBottomWidth }]}>
        <CustomText style={styles.QuestionText}>{section.title}</CustomText>
        <Icon name={'more-arrow'} style={[styles.ExpandIcon, transformStyle]} size={16} color={isDark ? palette.white : palette.blue04}/>
      </View>
    )
  }).current

  const _renderContent = useRef((section, index: number, isActive: boolean) => {
    const borderBottomWidth = isActive && index !== homeFaqConfig?.faq?.length - 1 ? 1 : 0
    return (
      <View style={[styles.AnswerContainer, { borderBottomWidth }]}>
        <CustomText style={styles.AnswerText}>{section.content}</CustomText>
      </View>
    )
  }).current

  const _updateSections = (activeSections) => {
    setActiveSections(activeSections)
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
          renderAsFlatList={true}
        />
      </View>
      <View style={styles.FAQFooterContainer}>
        <CustomText style={styles.ChatHelperText}>Still Need Help?</CustomText>
        <CustomPressable useRn={true} style={styles.ChatButton} onPress={openChatBot}>
          <Icon name={'more-help'} size={18} color={colors.palette.white} />
          <CustomText style={styles.ChatText}>CHAT WITH US</CustomText>
        </CustomPressable>
      </View>
    </>
  )
})
