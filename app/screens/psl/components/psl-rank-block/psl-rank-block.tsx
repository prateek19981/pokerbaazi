import { CustomImage, CustomText, CustomTouchableOpacity, CustomView, Icon } from '@components'
import { useStores } from '@models'
import React, { useRef } from 'react'
import { styles } from './psl-rank-block.styles'
import { colors } from '@theme'
import { DATE_FORMAT, formatDate } from '@services'
import { getImage } from '@assets'
import { useNavigation } from '@react-navigation/core'

export const PslRankBlock = React.memo((): React.JSX.Element => {
  const stores = useStores()
  const navigation = useNavigation()
  const { auctionStartDate, pslHome, widgetButtonConfig  } = stores.AppStaticConfigStore.pslConfig ?? {}
  const { leaderBoardEntries } = stores.PSLStore
  const { currentUser } = leaderBoardEntries ?? {}
  const date = `On ${formatDate(auctionStartDate, DATE_FORMAT.DD_Mmm_YYYY)}`

  const onButtonPress = useRef(() => navigation.navigate('PSLLeaderBoard')).current
  return (
    <CustomView style={styles.BlockContainer}>
      <CustomView style={styles.TopWrap}>
        <CustomText style={styles.DateText}>{date}</CustomText>
        <CustomView style={styles.BadgeWrap}>
          <Icon name='tick-icon' color={colors.palette.green39} style={styles.TickIcon} size={16}/>
          <CustomText style={styles.BadgeLabel}>{pslHome?.rankBlockBadgeText}</CustomText>
        </CustomView>
      </CustomView>
      <CustomText style={styles.Title}>{pslHome?.rankBlockTitlePositive ?? ''}</CustomText>
      <CustomView style={styles.ScoreWrap}>
        <CustomView style={styles.ScoreItem}>
          <CustomView style={[styles.ScoreImageWrap, { backgroundColor: colors.palette.green08 }]}>
            <CustomImage style={styles.ScoreImage} source={getImage('psl_leaderboard_badge')}/>
          </CustomView>
          <CustomView style={styles.ScoreLabelWrap}>
            <CustomText style={styles.ScoreLabel}>{pslHome?.rankBlockLable1}</CustomText>
            <CustomText style={styles.ScoreValue}>{currentUser?.rank}</CustomText>
          </CustomView>
        </CustomView>
        <CustomView style={styles.ScoreItem}>
          <CustomView style={[styles.ScoreImageWrap, {backgroundColor: colors.palette.yellow012}]}>
            <Icon size={24} color={colors.palette.yellow03} name='climb-up-solid'/>
          </CustomView>
          <CustomView style={styles.ScoreLabelWrap}>
            <CustomText style={styles.ScoreLabel}>{pslHome?.rankBlockLable2}</CustomText>
            <CustomText style={styles.ScoreValue}>{currentUser?.points}</CustomText>
          </CustomView>
        </CustomView>
      </CustomView>
      <CustomTouchableOpacity style={styles.Button} onPress={onButtonPress}>
        <CustomText style={styles.ButtonText}>{widgetButtonConfig?.checkLeaderboard?.text}</CustomText>
      </CustomTouchableOpacity>
    </CustomView>
  )
})