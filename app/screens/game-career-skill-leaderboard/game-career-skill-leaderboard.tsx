import {
  CustomFastText,
  CustomTouchableOpacity,
  IconHeader,
  ReactNativeModal,
  ScreenHeader,
  SkillLeaderboard
} from '@components'
import { SVGS } from '@assets'
import { useStores } from '@models'
import { useNavigation } from '@react-navigation/native'

import { colors } from '@theme'
import { TRACK_EVENTS, trackEventCleverTap } from '@utils'
import React, { FC, JSX, ReactElement, useRef, useState } from 'react'
import { View } from 'react-native'
import { MSITE_PAGES } from '../m-site/m-site-pages'
import { styles } from './game-career-skill-leaderboard.styles'

const HeaderRightComponent: FC = () => {
  const navigation = useNavigation()
  const [isToolTipVisible, setToolTipVisible] = useState<boolean>(false)
  const store = useStores()

  const showToolTip = useRef(() => {
    setToolTipVisible(true)
  }).current

  const hideToolTip = useRef(() => {
    setToolTipVisible(false)
  }).current

  const onPressKnowMore = useRef(() => {
    hideToolTip()
    trackEventCleverTap(TRACK_EVENTS.SKILL_SCORE_INFO_CLICKED, store?.AuthStore, { tool_tips: 'skill_board'  }, true, false)
    navigation.navigate('MSite', {
      title: 'What Is Skill Score?',
      mSiteFileName: MSITE_PAGES.SKILL_SCORE_HTP
    })
  }).current

  const DescriptionModal = (): JSX.Element | null =>
    isToolTipVisible
      ? (
        <ReactNativeModal
          isVisible={true}
          onBackdropPress={hideToolTip}
          animationOutTiming={0}
          animationInTiming={300}
          animationIn={'fadeIn'}
          backdropColor={colors.palette.transparent}
          useNativeDriver={true}
        >
          <CustomTouchableOpacity style={styles.ToolTipContainer} onPress={onPressKnowMore} activeOpacity={0.9}>
            <View style={styles.ToolTipArrow} />
            <View style={styles.ToolTipContentContainer}>
              <CustomFastText style={styles.DescriptionText}>{'Skill score board ranks top 100 tournament players based on their skill score'}</CustomFastText>
              <CustomFastText style={styles.KnowMoreText}>{'More about skill score ->'}</CustomFastText>
            </View>
          </CustomTouchableOpacity>
        </ReactNativeModal>
      )
      : null

  const onSearchClick = (): void => {
    navigation.navigate('GameCareerPlayerRank', { navigationFrom: 'skill-score-search' })
  }

  const SearchComponent = (): ReactElement => <CustomTouchableOpacity testID = {'skill-score-search-icon'} onPress={onSearchClick}>
    <SVGS.FilterSearchIcon height={24} width={24} fill={colors.palette.white} />
  </CustomTouchableOpacity>

  return (
    <>
      <CustomTouchableOpacity onPress={showToolTip} style={styles.HeaderRightComponentContainer}>
        <SearchComponent/>
        <IconHeader icon="header-question" color={colors.palette.white} size={24} style={styles.IconQuestion} />
      </CustomTouchableOpacity>
      <DescriptionModal />
    </>
  )
}

export const GameCareerSkillLeaderboard: FC = () => (
  <View style={styles.Container}>
    <SkillLeaderboard isModal={false} />
    <ScreenHeader
      title={'Skill Score Board'}
      containerStyle={styles.HeaderContainerStyle}
      rightComponent={
        <HeaderRightComponent />
      }
    />
  </View>
)
