import { FC, useCallback, useMemo } from 'react'
import { CustomImage, CustomImageBackground, CustomPressable, CustomText, CustomView, IconAvatar, UpDownArrow } from '@components'
import { styles } from './generic-leaderboard-update-modal.styles'
import { getAvatarIcon, getImage } from '@assets'

interface IGridItem {
  title: string
  image: string
  value: number
  key: string
  jumpValue: number
}

interface IRankChangeConfig {
  rankUpImage: string
  rankUpBgImage: string
  rankDownImage: string
  rankDownBgImage: string
  rankSameImage: string
  rankSameBgImage: string
  rankUpText: string
  rankDownText: string
  rankSameText: string
}

interface IMessageItem {
  image?: string
  title?: string
  description?: string
}

interface IUser {
  userName: string
  location: string
  avatarImage: number
}

export interface IGenericLeaderboardUpdateModal {
  title: string
  bgImage: string
  buttonText: string
  rankItemGrid: IGridItem[]
  rankChangeConfig: IRankChangeConfig
  messageItem: IMessageItem
  user: IUser
  onPress: () => void
  hideModal: () => void
}

interface IRankAsset {
  bgImage: string
  image: string
  text: string
}

const getRankAsset = (rankJump: number = 0, changeConfig?: IRankChangeConfig): IRankAsset => {
  if (rankJump < 0) {
    return {
      bgImage: changeConfig?.rankDownBgImage ?? 'image_rank_red_bg',
      image: changeConfig?.rankDownImage ?? 'image_rank_down',
      text: changeConfig?.rankDownText ?? 'Rank Down'
    }
  } else if (rankJump > 0) {
    return {
      bgImage: changeConfig?.rankUpBgImage ?? 'image_rank_green_bg',
      image: changeConfig?.rankUpImage ?? 'image_rank_up',
      text: changeConfig?.rankUpText ?? 'Rank Up'
    }
  } else {
    return {
      bgImage: changeConfig?.rankSameBgImage ?? 'image_rank_orange_bg',
      image: changeConfig?.rankSameImage ?? 'image_rank_no_change',
      text: changeConfig?.rankSameText ?? 'Update'
    }
  }
}

export const GenericLeaderboardUpdateModal: FC<IGenericLeaderboardUpdateModal> = (props) => {
  const { title, bgImage, rankItemGrid = [], buttonText, rankChangeConfig, messageItem, user, onPress, hideModal } = props

  const { primaryItem, rankChangeText } = useMemo(() => {
    const primaryItem = rankItemGrid?.find((item: IGridItem) => item?.key === 'primary')
    const rankChangeText = primaryItem?.jumpValue ? (primaryItem.jumpValue > 0 ? `+${primaryItem.jumpValue}` : primaryItem.jumpValue) : 'NO'
    return { primaryItem, rankChangeText }
  }, [rankItemGrid])

  const primaryAssets = useMemo(() => getRankAsset(primaryItem?.jumpValue, rankChangeConfig), [primaryItem, rankChangeConfig])

  const renderGridItem = useCallback(
    (item: IGridItem, index: number) => (
      <CustomView style={styles.GridItem} key={`${item.key}_${index}`}>
        <CustomImage style={styles.GridImage} source={getImage(item.image)} />
        <CustomView style={styles.Flex}>
          <CustomText style={styles.GridItemTitle}>{item.title}</CustomText>
          <CustomView style={styles.GridItemDescRow}>
            <CustomText style={styles.GridItemDesc}>{item.value}</CustomText>
            <UpDownArrow jumpValue={item.jumpValue} />
          </CustomView>
        </CustomView>
      </CustomView>
    ),
    []
  )

  const onButtonPress = (): void => {
    onPress?.()
    hideModal?.()
  }

  return (
    <CustomView style={styles.ModalContainer}>
      <CustomView style={styles.ItemContainer}>
        <CustomImage style={styles.BgImage} source={getImage(bgImage)} />
        <CustomText style={styles.Title}>{title}</CustomText>
        <CustomView style={styles.CardContainer}>
          <CustomView style={styles.CardRow}>
            <IconAvatar icon={getAvatarIcon(user?.avatarImage)} style={styles.UserImage} showRing={true} />
            <CustomView style={styles.UserContent}>
              <CustomText style={styles.UserName}>{user?.userName}</CustomText>
              <CustomText style={styles.UserCity}>{user?.location}</CustomText>
            </CustomView>
            <CustomImageBackground style={styles.RankChangeBgImage} source={getImage(primaryAssets.bgImage)}>
              <CustomImage style={styles.RankIcon} source={getImage(primaryAssets.image)} />
              <CustomView>
                <CustomText style={styles.RankChangeText}>{rankChangeText}</CustomText>
                <CustomText style={styles.RankChangeSubText}>{primaryAssets?.text}</CustomText>
              </CustomView>
            </CustomImageBackground>
          </CustomView>
          <CustomView style={styles.ItemGridRow}>{rankItemGrid.map(renderGridItem)}</CustomView>
        </CustomView>
        <CustomView style={styles.MessageContiner}>
          {messageItem?.image ? <CustomImage style={styles.MessageIcon} source={getImage(messageItem.image)} /> : null}
          <CustomView style={styles.Flex}>
            {messageItem?.title ? <CustomText style={styles.MessageTitle}>{messageItem.title}</CustomText> : null}
            {messageItem?.description ? <CustomText style={styles.MessageSubText}>{messageItem.description}</CustomText> : null}
          </CustomView>
        </CustomView>
        <CustomPressable style={styles.ButtonStyle} onPress={onButtonPress}>
          <CustomText style={styles.ButtonTitleStyle}>{buttonText}</CustomText>
        </CustomPressable>
      </CustomView>
    </CustomView>
  )
}
