import React from 'react'
import { CustomView, CustomFastText, CustomImage } from '@components'
import { observer } from 'mobx-react-lite'
import { styles } from './rewards-slab-card.styles'
import { translate } from '@translate'
import { images } from '@utils'
import { colors } from '@theme'
import { useStores } from '@models'

interface RewardSlabCardProps {
  index: number
  upperLimit?: number
  lowerLimit?: number
  reward: number
}

const getUserIcon = (idx = 0) => {
  switch (idx) {
    case 0:
      return images.image_player_single
    case 1:
      return images.image_player_two
    case 2:
      return images.image_player_three
    default:
      return images.image_player_multi
  }
}

const getSlabColor = (idx = 0) => {
  switch (idx) {
    case 0:
      return colors.palette.black80
    case 1:
      return colors.palette.brown93
    case 2:
      return colors.palette.brownC3
    default:
      return colors.palette.redF27
  }
}

export const RewardSlabCard: React.FC<RewardSlabCardProps> = observer((props) => {
  const { index, upperLimit, lowerLimit, reward } = props  
  const store = useStores()
  const isAppLanguageEnglish = store.AppStateStore?.isAppLanguageEnglish

  const friendText = translate( (lowerLimit === 1 && upperLimit === 1)
    ? (isAppLanguageEnglish ? `referAndEarn.friend` : `referAndEarn.friendHi`)
    : (isAppLanguageEnglish ? `referAndEarn.friends`: `referAndEarn.friendsHi`))

  const friendRewardText = translate(isAppLanguageEnglish ? `referAndEarn.friendReward`: `referAndEarn.friendRewardHi`)
  return (
    <>
    { index !== 0 && <CustomImage source={images.image_down_arrow} height={7} width={10} style={styles.DownArrowStyle} /> }
    <CustomView key={index} style={styles.Container}>
      <CustomImage style={styles.RewardIcon} source={getUserIcon(index)} />
      <CustomView style={styles.FriendsContainer}>
        <CustomView style={styles.LimitContainer}>
          {lowerLimit && <CustomFastText style={[styles.LowerLimit, { color: getSlabColor(index) }]}>{lowerLimit}</CustomFastText>}
          { upperLimit && upperLimit !== lowerLimit && (
            <CustomFastText style={[styles.UpperLimit, { color: getSlabColor(index) }]}>{`${lowerLimit ? '-' : ''}${upperLimit}`}</CustomFastText>
          )}
          { lowerLimit && !upperLimit && (
            <CustomFastText style={[styles.UpperLimit, { color: getSlabColor(index) }]}>+</CustomFastText>
          )}
          <CustomFastText style={[styles.Friends, { color: getSlabColor(index) }]}>{friendText}</CustomFastText>
        </CustomView>

        <CustomView style={styles.RewardContainer}>
          <CustomFastText style={[styles.RewardAmount, { color: getSlabColor(index) }]}>{reward}%</CustomFastText>
          <CustomFastText style={[ styles.RewardText, { color: getSlabColor(index) } ]} >{friendRewardText}</CustomFastText>
        </CustomView>
      </CustomView>
    </CustomView>
    </>
  )
})
