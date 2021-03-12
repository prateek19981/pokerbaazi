import React, { useCallback, useEffect } from 'react'
import { FlatList, Text, View } from 'react-native'
import Svg, { Defs, LinearGradient, Rect, Stop } from 'react-native-svg'
import { observer } from 'mobx-react-lite'
import last from 'lodash/last'

import { ITEM_HEIGHT, ITEM_WIDTH, styles } from './prize.styles'
import { colors, Icon } from '../../../../../app/theme'
import { useStores } from '@models'
import { convertNumberToCommasKLC, images, fixedToDecimal } from '@utils'

import { CardView } from '../../../../components'
import { CustomImage } from '../../../../components/custom-image/custom-image'
import { useNavigation } from '@react-navigation/core'

const gobletGold = images['image_goblet_gold']
const gobletSilver = images['image_goblet_silver']
const gobletBronze = images['image_goblet_bronze']
const moneyIcon = images['image_money']
const gobletIcon = images['image_goblet']
const starIcon = images['image_star']
const userIcon = images['image_user']

const ITEMS_HEIGHT = 59

export interface PrizeScreenProps {
  tourneyInfo: any
}

const getItemData = (item, isWinnerList, prizeAmount) => {
  const position = isWinnerList ? item.rank : item.label
  const title = isWinnerList ? item.playerName : '-'
  const value = isWinnerList ? `${item.winAmount}` : item.value
  const splitType = isWinnerList ? '.' : ' '
  let [money, percents] = typeof value === 'string' ? value.split(`${splitType}`) : [0, 0]
  percents = isWinnerList ? `(${fixedToDecimal((Number(money) / Number(prizeAmount)) * 100, 2, false)}%)` : percents
  return { position, title, money, percents }
}

export const Prize: React.FunctionComponent<PrizeScreenProps> = observer(() => {
  const store = useStores()
  const navigation = useNavigation()

  const prizeList = store.HomeTourneysDetails.prizeList
  const winnerList = store.HomeTourneysDetails.winnerList

  const prizeAmount = store.HomeTourneysDetails.prizeAmount
  const auth = store.AuthDetails
  const userName = auth.userNickname
  const isWinnerList = !!winnerList && !!winnerList.length
  const list = isWinnerList ? winnerList : prizeList
  const isAllItemsVisible = list && list.length < 6

  let isElementFound = false
  let selectedItem = {}

  useEffect(() => {
    if (isWinnerList) {
      winnerList.map(element => {
        if (element.playerName === userName) {
          selectedItem = element
          isElementFound = true
        }
      })
    }
  })

  const renderItem = useCallback(
    item => {
      const { position, title, money, percents } = getItemData(item, isWinnerList, prizeAmount)

      return (
        <View style={styles.ItemContainer}>
          <CardView
            style={styles.CardContainer}
            isTouchable={true}
            onPress={() => navigation.navigate('LobbyWinnersModal', {
              winnerId: item.userId,
              userName: item.userName,
            })}
          >
            <View style={styles.FistItemRowContent}>
              {(item.label === 1 && <CustomImage source={gobletGold} style={styles.IconLarge} />) ||
                (item.label === 2 && <CustomImage source={gobletSilver} style={styles.IconLarge} />) ||
                (item.label === 3 && <CustomImage source={gobletBronze} style={styles.IconLarge} />) || (
                <Text style={styles.TextPrimary}>{position}</Text>
              )}
            </View>
            <View style={styles.SecondItemRowContent}>
              <Text style={styles.TextPrimary}>{title}</Text>
            </View>
            <View style={styles.ThirdItemRowContent}>
              <CustomImage source={moneyIcon} style={styles.MoneyIconStyle} />
              <Text style={styles.TextPrimaryBlack}>{`${convertNumberToCommasKLC(
                +money,
                true,
                false,
                true,
              )}  ${`${percents}` || ''}`}</Text>
            </View>
          </CardView>
        </View>
      )
    },
    [isWinnerList],
  )

  const renderHeader = () => {
    return (
      <View style={styles.HeaderContainer}>
        <View style={styles.HeaderFirstContentContainer}>
          <View style={styles.RowContainer}>
            <View style={styles.ContainerCentered}>
              <View style={styles.RowContainerCentered}>
                <CustomImage source={gobletIcon} style={styles.IconHeaderStyle} />
                <Text style={styles.TextHeadline}>{convertNumberToCommasKLC(prizeAmount, true, false, true)}</Text>
              </View>
            </View>
            <View style={styles.ContainerCentered}>
              <View style={styles.RowContainerCentered}>
                <CustomImage source={userIcon} style={styles.IconHeaderStyle} />
                <Text style={styles.TextHeadline}>{list ? list.length : 0}</Text>
              </View>
            </View>
          </View>
          <View style={styles.RowContainer}>
            <View style={styles.PrizePoolContainer}>
              <Text style={styles.TextMinion}>Prize Pool</Text>
            </View>
            <View style={styles.ContainerCentered}>
              <View style={styles.RowContainerCentered}>
                <Text style={styles.TextMinion}>Places Paid</Text>
                <Icon name={'healp'} size={19} color={colors.palette.lightblue} style={styles.IconHeaderStyle} />
              </View>
            </View>
          </View>
        </View>
        <View style={styles.HeaderRankAndPrizeContainer}>
          <View style={styles.HeaderRankTextContainer}>
            <Text style={styles.TextCaption}>Rank</Text>
          </View>
          <View style={styles.HeaderPrizeTextContainer}>
            <Text style={styles.TextCaption}>Prize</Text>
          </View>
        </View>
      </View>
    )
  }

  const renderListFooter = () => {
    const lastItem = last(list)

    if (!isElementFound || isAllItemsVisible) {
      return undefined
    }
    const { position, title, money, percents } = getItemData(selectedItem, isWinnerList, prizeAmount)

    return (
      <View style={styles.ListFooterContainer}>
        <Svg height={ITEM_HEIGHT} width={ITEM_WIDTH}>
          <Defs>
            <LinearGradient id="grad" x1="0" y1="0" x2="1" y2="0">
              <Stop offset="0" stopColor={colors.palette.blue01} stopOpacity="1" />
              <Stop offset="1" stopColor={colors.palette.cyan37} stopOpacity="1" />
            </LinearGradient>
          </Defs>
          <Rect rx={5} ry={5} x="0" y="0" width="100%" height="100%" fill="url(#grad)" />
        </Svg>
        <View style={styles.LinearGradientContainer}>
          <View style={styles.LinearGradientContentContainer}>
            <Text style={styles.LinearGradientId}>{position}</Text>
            <Text style={styles.QueensBoulevardText}>{title}</Text>
            <CustomImage source={moneyIcon} style={styles.MoneyIconStyle} />
            <Text style={styles.LinearGradientText}>
              {convertNumberToCommasKLC(+money, true, false, true)} {percents}
            </Text>
          </View>
        </View>
      </View>
    )
  }

  const getItemLayout = (data, index) => {
    return { length: ITEMS_HEIGHT, offset: ITEMS_HEIGHT * index, index }
  }

  return (
    <View style={styles.Container}>
      <FlatList
        data={!isAllItemsVisible ? list.slice(0, list.length - 1) : list.slice()}
        ListHeaderComponent={renderHeader}
        getItemLayout={getItemLayout}
        renderItem={({ item }) => renderItem(item)}
        keyExtractor={(item, index) => String(((isWinnerList ? item.rank : item.label) || '') + index)}
        contentContainerStyle={styles.FlatListContentContainer}
        ListEmptyComponent={
          <View style={styles.EmptyList}>
            <Text style={styles.TextPrimaryBlack}>No prizes yet</Text>
          </View>
        }
      />
      {renderListFooter()}
    </View>
  )
})
