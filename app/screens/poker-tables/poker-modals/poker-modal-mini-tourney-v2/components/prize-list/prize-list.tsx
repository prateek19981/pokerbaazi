import { getImage } from '@assets'
import { IClubbedPrizeListData, ICombinedPrizeListData, TOURNAMENT_PRIZE_TYPE, TOURNAMENT_TYPE_MAP, IDynamicLobbyData } from '@baazi-games/connector-services'
import { CustomFastText, CustomFlashList, CustomImage, CustomImageBackground, CustomView, Icon } from '@components'
import { translate } from '@translate'

import { convertNumberToCommasKLC, DATE_FORMAT, formatDate, getFormattedPrize, images, Logger } from '@utils'
import React, { FunctionComponent, JSX, memo, useCallback, useEffect, useRef, useState } from 'react'
import { TTourneyDetailsV2Type } from '../../../../../../models/home-tourney-v2'
import { TabLoader } from '../tab-loader/tab-loader'
import Reanimated, { FadeIn } from 'react-native-reanimated'

import { ITEM_HEIGHT, styles } from './prize-list.styles'
import { colors } from '@theme'
import { useParentSattyListGraphQL } from '../../../../../home-tourney/use-tourney-list'

const ListHeader = (): JSX.Element => (
  <CustomView style={[styles.HeaderContainer, styles.H30]}>
    <CustomFastText style={styles.TableDetailsRankHeader}>Rank</CustomFastText>
    <CustomFastText style={styles.TableDetailsPrizeHeader}>Prizes</CustomFastText>
  </CustomView>
)

const ItemSeparator = (): JSX.Element => (
  <CustomView style={styles.ItemSeparator} />
)

export interface PrizeListProps {
  tourneyLobby: TTourneyDetailsV2Type | null
  multiDayFinalLevelMsg: string
}

const onGraphQLQueryError = () => {
  Logger.error('WinnerPopupNew::onGraphQLQueryError', new Error('Error in fetching tourney listing from tourney details'))
}

export const PrizeList: FunctionComponent<PrizeListProps> = memo((props) => {
  const { tourneyLobby, multiDayFinalLevelMsg = '' } = props

  const [loading, setLoading] = useState(true)
  const [clubbedPrizeList, setClubbedPrizeList] = useState<IClubbedPrizeListData[]>([])
  const dynamicLobbyData = (tourneyLobby?.dynamicLobbyData as IDynamicLobbyData) || null
  const { parentTourney, fetchParentSattyData } = useParentSattyListGraphQL(dynamicLobbyData.tournamentId, tourneyLobby, onGraphQLQueryError)

  const isPSLTourney = dynamicLobbyData?.tournamentTypeId === TOURNAMENT_TYPE_MAP.PSL_FREEZEOUT
  const prizeType = dynamicLobbyData?.prizeType ?? TOURNAMENT_PRIZE_TYPE.MONEY
  const EmptyComponent = useCallback((): JSX.Element => {
    if (!(dynamicLobbyData.isMultiDay && !dynamicLobbyData?.isFinalDay) || !parentTourney)
      return <CustomView style={styles.EmptyListContainer}>
        <CustomFastText style={styles.EmptyListText}>Survivors will qualify for the Final</CustomFastText>
      </CustomView>
    else
      return (
        <CustomView style={styles.MDTPrizeContainer}>
          <CustomImage style={styles.MDTPrizeIcon} source={getImage('mdt_prize_icon')} contentFit={'contain'} />
          <CustomImageBackground style={styles.MDTImageBG} source={getImage('mdt_prize_container_dark')} contentFit={'fill'} >
            <CustomView style={styles.MDTInnerContainer}>
              <CustomView style={styles.ParentNameContainer}>
                <Icon name="star-solid" size={12} color={colors.palette.greyD9} />
                <CustomFastText style={styles.ParentName}>{parentTourney?.tourneyShortName || parentTourney?.tourneyName}</CustomFastText>
                <Icon name="star-solid" size={12} color={colors.palette.greyD9} />
              </CustomView>
              <CustomFastText style={styles.ParentTime}>{`Starts on ${formatDate(parentTourney?.startTime, DATE_FORMAT.DO_MMM_at_H_MMA) }`}</CustomFastText>
              <CustomView style={styles.PrizePoolView}>
                <CustomImage source={getImage('parent_prize_adder')} style={styles.ParentPrizeAdder} />
                <CustomImage style={styles.PrizePoolIcon} source={getImage('prize_icon_v2')} />
                <CustomFastText style={styles.ParentPrize}>{`₹${convertNumberToCommasKLC(parentTourney?.winAmount, true, false, true)}`}</CustomFastText>
                <CustomImage source={getImage('parent_prize_adder')} style={[styles.ParentPrizeAdder, styles.RotatedImage]} />
              </CustomView>
              <CustomView style={styles.InfoContainer}>
                <CustomFastText style={styles.BlindLevelText}>{multiDayFinalLevelMsg?.replace('__BLIND_LEVEL__', String(dynamicLobbyData?.finalLevelBlinds?.level))}</CustomFastText>
              </CustomView>
            </CustomView>
          </CustomImageBackground>
        </CustomView>
      )
  }, [dynamicLobbyData, parentTourney])

  const renderItem = useCallback(({ item }: { item: IClubbedPrizeListData }): JSX.Element => {
    const { rank, amount, isPrizeTicket } = item
    return (
      <CustomView style={styles.CardWrapper}>
        <CustomView style={styles.RankContainer}>
          <CustomFastText style={styles.TableDetailsRank}>{rank}</CustomFastText>
        </CustomView>
        <CustomView style={styles.PrizeContainer}>
          {!isPSLTourney ? <CustomImage style={styles.MoneyIconStyle} source={isPrizeTicket ? getImage('tournament_ticket') : images.image_games_tournament_entry} /> : null}

          <CustomFastText style={styles.TableDetailsPrize}>
            {isPrizeTicket ? translate('tourney.ticket') : `${getFormattedPrize(+amount, prizeType, false, true)}`}
          </CustomFastText>
        </CustomView>
      </CustomView>
    )
  }, [])

  const getData = useRef(async () => {
    setLoading(true)
    if (tourneyLobby) {
      if (dynamicLobbyData.isMultiDay && !dynamicLobbyData?.isFinalDay) {
        await fetchParentSattyData()
        setClubbedPrizeList([])
      } else {
        const combinedPrizeListData: ICombinedPrizeListData | undefined = await tourneyLobby.getPrizeListNew()
        if (combinedPrizeListData?.clubbedPrizeList?.length) {
          setClubbedPrizeList(combinedPrizeListData?.clubbedPrizeList)
        }
      }
    }
    setLoading(false)
  }).current

  useEffect(() => {
    getData()
  }, [])

  return (
    <>
      {
        !(dynamicLobbyData.isMultiDay && !dynamicLobbyData?.isFinalDay) ?  <ListHeader /> : null
      }
      {loading
        ? (
          <TabLoader />
        )
        : (
          <Reanimated.View entering={FadeIn}>
            <CustomFlashList
              data={clubbedPrizeList?.length ? clubbedPrizeList : []}
              renderItem={renderItem}
              estimatedItemSize={ITEM_HEIGHT}
              keyExtractor={(item) => String(item.rank || item.label)}
              containerStyle={styles.ListContainer}
              ItemSeparatorComponent={ItemSeparator}
              contentContainerStyle={styles.FlashListContentContainer}
              ListEmptyComponent={EmptyComponent}
            />
          </Reanimated.View>
        )}
    </>
  )
})
