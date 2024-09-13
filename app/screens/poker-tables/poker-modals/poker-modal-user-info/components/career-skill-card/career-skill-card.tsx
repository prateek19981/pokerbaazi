import { CustomTouchableOpacity, SkillCard } from '@components'
import { DefaultCareerData, StoreRef } from '@models'
import { UserCareerStatsData } from '@services'
import React, { memo, useCallback, useEffect, useState } from 'react'
import Reanimated, { FadeInDown } from 'react-native-reanimated'
import { PokerModalUserInfoUtils } from '../../poker-modal-user-info.utils'
import { styles } from './career-skill-card.styles'

export interface ICareerSkillCardProps {
  userId: number
  onCancelPress: () => void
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
  const { userId, onCancelPress } = props
  const [skillCardData, setSkillCardData] = useState<ISkillData>(DefaultSkillCardData)

  const fetchData = useCallback(async () => {
    const userIds: number[] = [userId]
    if (Number(StoreRef.store.AuthStore.userId) !== Number(userId)) {
      userIds.push(Number(StoreRef.store.AuthStore.userId))
    }
    const careerStatsData = await PokerModalUserInfoUtils.getCareerStats(userIds)
    setSkillCardData({
      careerData: careerStatsData?.[userId] || ({} as UserCareerStatsData),
      selfCareerData: careerStatsData?.[StoreRef.store.AuthStore.userId] || ({} as UserCareerStatsData),
      isLoading: false
    })
  }, [userId])

  useEffect(() => {
    fetchData()
  }, [fetchData])

  return (
    <CustomTouchableOpacity style={styles.OuterContainer} onPress={onCancelPress} activeOpacity={1}>
      <Reanimated.View style={styles.InnerContainer} entering={FadeInDown}>
        <SkillCard
          isForceDark={true}
          isSelf={StoreRef.store.AuthStore.userId === userId}
          careerData={skillCardData.careerData}
          selfCareerData={skillCardData.selfCareerData}
          isLoading={skillCardData.isLoading}
        />
      </Reanimated.View>
    </CustomTouchableOpacity>
  )
})
