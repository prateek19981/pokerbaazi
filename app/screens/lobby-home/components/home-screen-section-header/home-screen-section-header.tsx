import React, { FunctionComponent, memo, useMemo, useRef } from 'react'
import { View } from 'react-native'

import { AnimationType, CustomFastText, CustomImage, CustomTouchable, Icon, IconHeader, LangToggle } from '@components'
import { Device, getTestId, TRACK_EVENTS, trackEventCleverTap } from '@utils'
import { useTheme } from '@theme'
import { DIALOG_STATE } from '@constants'
import { useStores } from '@models'

import { makeStyles } from './home-screen-section-header.styles'

export interface HomeScreenSectionHeaderProps {
  section: any
  customMainTitleStyle: any
  customSubTitleStyle: any
  customRedirectionContainerStyle: any
  customRedirectionTextStyle: any
  customRedirectionIconStyle: any
  navigateTo: FunctionType
}

const MainTitle = ({ section, customMainTitleStyle }) => {

  const store = useStores()

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const showHelper = section.sectionRedirection?.showHelper && section.sectionRedirection?.helperMessageList?.length
  const titleImageUrl = section.titleImageUrl

  const onTitlePress = useRef(() => {
    if (showHelper) {
      trackEventCleverTap(TRACK_EVENTS.GAME_QUESTIONMARK_CLICKED, store.AuthStore, {
        gameType: section.sectionRedirection?.helperHeader
      })
      store.ToasterStore.showDialog({
        status: DIALOG_STATE.NONE,
        header: section.sectionRedirection?.helperHeader || "",
        messageList: section.sectionRedirection?.helperMessageList,
      })
    }
  }).current

  if (section.mainTitle) {
    return (
      <CustomTouchable
        testID={section.mainTitle}
        useRn={false}
        animated={false}
        activeOpacity={showHelper ? 0.6 : 1}
        onPress={onTitlePress}
        animationType={AnimationType.OPACITY}
        style={styles.SectionMainTitleContainer}
      >
        {titleImageUrl ? <CustomImage source={{ uri: titleImageUrl }} style={[styles.TitleImageStyle, section.titleImageStyle]} contentFit={'contain'} /> : null}
        <CustomFastText style={[styles.SectionMainTitle, customMainTitleStyle, section.mainTitleStyle]}>{section.mainTitle}</CustomFastText>
        {showHelper
          ? <Icon
            name={"header-question"}
            color={isDark ? colors.inverseBlackWhiteColor : colors.palette.grey88}
            size={26}
            style={styles.IconQuestion}
          />
          : null
        }
      </CustomTouchable>
    )
  }
  return null
}
const SubTitle = ({ section, customSubTitleStyle }) => {

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  if (section.subTitle) {
    return <CustomFastText style={[styles.SectionSubTitle, customSubTitleStyle, section.subTitleStyle]}>{section.subTitle}</CustomFastText>
  }
  return null
}

const Redirection = ({ section, customRedirectionContainerStyle, customRedirectionTextStyle, customRedirectionIconStyle, navigateTo }) => {

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const testID = useMemo(() => {
    const deeplinkParams = section.sectionRedirection?.deeplinkParams
    return getTestId(
      'HEADER',
      section.key,
      deeplinkParams?.redirectionType,
      deeplinkParams?.redirectionParams?.gameType,
      deeplinkParams?.redirectionParams?.subGameType,
      deeplinkParams?.redirectionParams?.redirectionUrl
    )
  }, [section])

  const onItemPress = useRef(() => { navigateTo(section.sectionRedirection.deeplinkParams, section.key, true) }).current

  return (
    section.sectionRedirection?.redirectionAvailable ? (
      <CustomTouchable
        testID={testID}
        useRn={Device.isIOS}
        animated={Device.isIOS}
        animationType={Device.isIOS ? AnimationType.PRESS : AnimationType.OPACITY}
        onPress={onItemPress}
      >
        <View style={[styles.SectionHeaderRedirectionContainer, customRedirectionContainerStyle, section.sectionRedirection.redirectionContainerStyle]}>
          {!(section.sectionRedirection?.redirectionText === '') && (
            <CustomFastText style={[styles.SectionRedirectionText, customRedirectionTextStyle, section.sectionRedirection.redirectionTextStyle]}>
              {section.sectionRedirection?.redirectionText}
            </CustomFastText>
          )}
          <IconHeader icon={'header-back'} color={customRedirectionIconStyle?.fill || colors.palette.blue04} size={11} style={styles.RedirectionIcon} />
        </View>
      </CustomTouchable>
    ) : section.key === 'LEARN_VIDEOS' ? <LangToggle /> : null
  )
}

const HomeScreenSectionHeaderComponent: FunctionComponent<HomeScreenSectionHeaderProps> = (props) => {
  const {
    section,
    customMainTitleStyle,
    customSubTitleStyle,
    customRedirectionContainerStyle,
    customRedirectionTextStyle,
    customRedirectionIconStyle,
    navigateTo,
  } = props

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  return (
    <View style={styles.SectionHeader}>
      <View style={styles.SectionHeaderTextContainer}>
        <MainTitle section={section} customMainTitleStyle={customMainTitleStyle}/>
        <Redirection
          section={section}
          customRedirectionContainerStyle={customRedirectionContainerStyle}
          customRedirectionTextStyle={customRedirectionTextStyle}
          customRedirectionIconStyle={customRedirectionIconStyle}
          navigateTo={navigateTo}
        />
      </View>
      <SubTitle section={section} customSubTitleStyle={customSubTitleStyle}/>
    </View>
  )
}

export const HomeScreenSectionHeader = memo(HomeScreenSectionHeaderComponent)
