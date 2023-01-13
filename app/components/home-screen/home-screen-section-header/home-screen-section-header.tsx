import React, { FunctionComponent, memo, useRef } from 'react'
import { View } from 'react-native'

import { useTheme } from '@theme'

import { AnimationType, CustomPressable, CustomText } from '../../custom-native-components'
import { LangToggle } from '../../lang-toggle'

import SectionRedirection from '../../common-assets/section-redirection.svg'

import { makeStyles } from './home-screen-section-header.styles'
import { Device } from '@utils'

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

  const customHeaderMainTitleStyle = section.mainTitleStyle
    ? { ...customMainTitleStyle, ...section.mainTitleStyle }
    : customMainTitleStyle
  const headerMainTitleStyle = { ...styles.SectionMainTitle, ...customHeaderMainTitleStyle }

  const customHeaderSubTitleStyle = section.subTitleStyle
    ? { ...customSubTitleStyle, ...section.subTitleStyle }
    : customSubTitleStyle
  const headerSubTitleStyle = { ...styles.SectionSubTitle, ...customHeaderSubTitleStyle }

  const onItemPress = useRef(() => { navigateTo(section.sectionRedirection.deeplinkParams, section.key, true) }).current

  return (
    <>
      <View style={styles.SectionHeader}>
        <View style={styles.SectionHeaderTextContainer}>
          {!(section.mainTitle === '') && <CustomText style={headerMainTitleStyle}>{section.mainTitle}</CustomText>}
          {!(section.subTitle === '') && <CustomText style={headerSubTitleStyle}>{section.subTitle}</CustomText>}
        </View>
        {section.sectionRedirection?.redirectionAvailable ? (
          <CustomPressable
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
        ) : section.key === 'LEARN_VIDEOS' ? (
          <LangToggle />
        ) : null}
      </View>
    </>
  )
}

export const HomeScreenSectionHeader = memo(HomeScreenSectionHeaderComponent)
