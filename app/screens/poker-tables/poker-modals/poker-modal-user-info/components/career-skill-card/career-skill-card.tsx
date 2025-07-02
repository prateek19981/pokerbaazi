import { CustomTouchableOpacity, SkillCard, SkillCardTutorial } from '@components'
import { DefaultCareerData, useStores } from '@models'
import { UserCareerStatsData } from '@services'
import React, { memo, useCallback, useEffect, useMemo, useRef, useState } from 'react'
import Reanimated, { FadeInDown } from 'react-native-reanimated'
import { PokerModalUserInfoUtils } from '../../poker-modal-user-info.utils'
import { styles } from './career-skill-card.styles'
import { StyleProp, ViewStyle } from 'react-native'

export interface ICareerSkillCardProps {
  userId: number
  onCancelPress: () => void
  onSkillBoardPress: () => void
  onSkillScoreHelperPress: () => void
  outerContainerStyle?: StyleProp<ViewStyle>
}

interface ISkillData {
  careerData: UserCareerStatsData
  selfCareerData: UserCareerStatsData
  isLoading: boolean
}

const DefaultSkillCardData: ISkillData = {
  careerData: DefaultCareerData,
  selfCareerData: DefaultCareerData,
  isLoading: true
}

export const CareerSkillCard = memo((props: ICareerSkillCardProps) => {
  const { userId, onCancelPress, onSkillBoardPress, onSkillScoreHelperPress, outerContainerStyle } = props
  const store = useStores()
  const [skillCardData, setSkillCardData] = useState<ISkillData>(DefaultSkillCardData)
  const [showSkillCardTutorial, setShowSkillCardTutorial] = useState<boolean>(store.AppStateStore.showSkillCardTableTutorial)

  const hideSkillCardTutorial = useRef(() => {
    setShowSkillCardTutorial(false)
    store.AppStateStore.setShowSkillCardTableTutorial(false)
  }).current

  const fetchData = useCallback(async () => {
    const userIds: number[] = [userId]
    if (Number(store.AuthStore.userId) !== Number(userId)) {
      userIds.push(Number(store.AuthStore.userId))
    }
    const careerStatsData = await PokerModalUserInfoUtils.getCareerStats(userIds)
    setSkillCardData({
      careerData: careerStatsData?.[userId] || ({} as UserCareerStatsData),
      selfCareerData: careerStatsData?.[store.AuthStore.userId] || ({} as UserCareerStatsData),
      isLoading: false
    })
  }, [userId])

  const enteringEffect = useMemo(() => (showSkillCardTutorial ? undefined : FadeInDown), [showSkillCardTutorial])

  useEffect(() => {
    fetchData()
  }, [])

  return (
    <CustomTouchableOpacity style={[styles.OuterContainer, outerContainerStyle]} onPress={onCancelPress} activeOpacity={1}>
      <Reanimated.View style={styles.InnerContainer} entering={enteringEffect}>
        <SkillCard
          isForceDark={true}
          isSelf={store.AuthStore.userId === userId}
          careerData={skillCardData.careerData}
          selfCareerData={skillCardData.selfCareerData}
          isLoading={skillCardData.isLoading}
          onSkillBoardPress={onSkillBoardPress}
          isTutorialShown={store.AppStateStore.showSkillCardTableTutorial}
          from={'GameTable'}
          onSkillScoreHelperPress={onSkillScoreHelperPress}
        />
      </Reanimated.View>
      {showSkillCardTutorial && !skillCardData.isLoading
        ? (
          <SkillCardTutorial
            isSelf={store.AuthStore.userId === userId}
            careerData={skillCardData.careerData}
            selfCareerData={skillCardData.selfCareerData}
            onPress={hideSkillCardTutorial}
            isForceDark={true}
            containerStyle={styles.SkillCardTutorialContainer}
            footerContainerStyle={styles.SkillCardTutorialFooterContainer}
          />
        )
        : null
      }
    </CustomTouchableOpacity>
  )
})
