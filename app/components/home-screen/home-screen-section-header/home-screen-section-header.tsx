import React, { FunctionComponent, memo, useMemo, useRef } from 'react'
import { View } from 'react-native'

import { useTheme } from '@theme'
import { Device, trackEventCleverTap, TRACK_EVENTS, getTestId } from '@utils'
import { DIALOG_STATE } from '@constants'
import { useStores } from '@models'

import { AnimationType, CustomPressable, CustomText } from '../../custom-native-components'
import { Icon } from '../../icon'
import { LangToggle } from '../../lang-toggle'

import SectionRedirection from '../../common-assets/section-redirection.svg'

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
  const store = useStores()

  const showHelper = section.sectionRedirection?.showHelper && section.sectionRedirection?.helperMessageList?.length

  const customHeaderMainTitleStyle = section.mainTitleStyle
    ? { ...customMainTitleStyle, ...section.mainTitleStyle }
    : customMainTitleStyle
  const headerMainTitleStyle = { ...styles.SectionMainTitle, ...customHeaderMainTitleStyle }

  const customHeaderSubTitleStyle = section.subTitleStyle
    ? { ...customSubTitleStyle, ...section.subTitleStyle }
    : customSubTitleStyle
  const headerSubTitleStyle = { ...styles.SectionSubTitle, ...customHeaderSubTitleStyle }

  const onItemPress = useRef(() => { navigateTo(section.sectionRedirection.deeplinkParams, section.key, true) }).current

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

  const SubTitle = () => (
    !(section.subTitle === '')
      ? <CustomText style={headerSubTitleStyle}>{section.subTitle}</CustomText>
      : null
  )

  const MainTitle = () => (
    !(section.mainTitle === '')
      ? <CustomPressable testID={section.mainTitle} useRn={true} onPress={onTitlePress} animationType={AnimationType.OPACITY} style={styles.SectionMainTitleContainer}>
          <CustomText style={headerMainTitleStyle}>{section.mainTitle}</CustomText>
          { showHelper
            ? <Icon
              name={"header-question"}
              color={isDark ? colors.inverseBlackWhiteColor : colors.palette.grey88}
              size={26}
              style={styles.IconQuestion}
            />
            : null
          }
        </CustomPressable>
      : null
  )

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

  const Redirection = () => (
    section.sectionRedirection?.redirectionAvailable ? (
        <CustomPressable
          testID={testID}
          useRn={true}
          animationType={Device.isIOS ? AnimationType.PRESS : AnimationType.OPACITY}
          onPress={onItemPress}
        >
          <View
            style={[
              styles.SectionHeaderRedirectionContainer,
              section.sectionRedirection.redirectionContainerStyle
                ? section.sectionRedirection.redirectionContainerStyle
                : customRedirectionContainerStyle,
            ]}
          >
            {!(section.sectionRedirection?.redirectionText === '') && (
              <CustomText
                style={[
                  styles.SectionRedirectionText,
                  section.sectionRedirection.redirectionTextStyle
                    ? section.sectionRedirection.redirectionTextStyle
                    : customRedirectionTextStyle,
                ]}
              >
                {section.sectionRedirection?.redirectionText}
              </CustomText>
            )}
            <SectionRedirection
              fill={customRedirectionIconStyle?.fill || '#000'}
              width={customRedirectionIconStyle?.width || 20}
            />
          </View>
        </CustomPressable>
    ) : section.key === 'LEARN_VIDEOS'
      ? <LangToggle />
      : null
  )

  return (
    <>
      <View style={styles.SectionHeader}>
        <View style={styles.SectionHeaderTextContainer}>
          <MainTitle />
          <Redirection />
        </View>
        <SubTitle />
      </View>
    </>
  )
}

export const HomeScreenSectionHeader = memo(HomeScreenSectionHeaderComponent)
