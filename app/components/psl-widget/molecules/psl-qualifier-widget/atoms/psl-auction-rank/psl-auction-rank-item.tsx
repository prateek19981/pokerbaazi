import { CustomText, CustomView, Icon } from '@components'
import { useStores } from '@models'
import { FC } from 'react'
import { styles } from './psl-auction-rank-item.styles'
import { colors } from '@theme'
import { observer } from 'mobx-react-lite'

type AuctionRankItemConfig = {
  qualifiedTitle: string
  qualifiedDescription: string
  probableQualifyTitle: string
  probableQualifyDescription: string
  notParticipatedTitle: string
  notParticipatedDescription: string
  notQualifiedTitle: string
  notQualifiedDescription: string
  rankHeading: string
  finalRankHeading: string
  disclaimer: string
}

type AuctionContent = {
  title: string
  description: string
  rankHeading?: string
  disclaimer?: string
}

const getAuctionContent = (
  userRank: number | null,
  isTopAuctionRank: boolean,
  isQualifierEnded: boolean,
  auctionRankItem: AuctionRankItemConfig
): AuctionContent => {
  if (!isQualifierEnded) {
    return {
      title: auctionRankItem.probableQualifyTitle,
      description: auctionRankItem.probableQualifyDescription,
      rankHeading: auctionRankItem.rankHeading
    }
  }
  if (!userRank) {
    return {
      title: auctionRankItem.notParticipatedTitle,
      description: auctionRankItem.notParticipatedDescription
    }
  }
  if (isTopAuctionRank) {
    return {
      title: auctionRankItem.qualifiedTitle,
      description: auctionRankItem.qualifiedDescription,
      rankHeading: auctionRankItem.finalRankHeading,
      disclaimer: auctionRankItem.disclaimer
    }
  }
  return {
    title: auctionRankItem.notQualifiedTitle,
    description: auctionRankItem.notQualifiedDescription,
    rankHeading: auctionRankItem.finalRankHeading
  }
}

export const PSLAuctionRankItem: FC = observer(() => {
  const store = useStores()
  const auctionRankItem = store.AppStaticConfigStore.pslConfig?.widgets?.auctionRank ?? {}
  const { userRank, totalParticipation, isQualifiedForAuction, isQualifierEnded } = store.PSLStore ?? {}

  if (!totalParticipation) return <></>

  const { title, description, rankHeading, disclaimer } = getAuctionContent(userRank, isQualifiedForAuction, isQualifierEnded, auctionRankItem)

  return (
    <CustomView style={styles.MainContainer}>
      <CustomText style={styles.Title}>{title}</CustomText>
      <CustomText style={[styles.SubTitle, userRank ? styles.SubTitleMargin : null]}>{description}</CustomText>
      {userRank
        ? <CustomView style={styles.RankView}>
          <CustomView style={styles.RankDescRow}>
            <Icon name="star-solid" size={12} color={colors.palette.yellow366} />
            <CustomText style={styles.RankDescText} numberOfLines={1}>
              {rankHeading ?? auctionRankItem.rankHeading}
            </CustomText>
            <Icon name="star-solid" size={12} color={colors.palette.yellow366} />
          </CustomView>
          <CustomText style={styles.RankText}>
            {userRank}
            <CustomText style={styles.TotalParticipantText}>{`/${totalParticipation}`}</CustomText>
          </CustomText>
        </CustomView>
        : null}
      {
        disclaimer
          ? <CustomText style={styles.DisclaimerText}>{disclaimer}</CustomText>
          : <></>
      }
    </CustomView>
  )
})
