import React, { useCallback, useEffect, useRef } from 'react'
import { FlatList, Text, TouchableOpacity, View } from 'react-native'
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

export const Prize: React.FunctionComponent<PrizeScreenProps> = observer(() => {
  const store = useStores()
  const navigation = useNavigation()

  const { prizeList, prizeAmount, parentTourneyDetails = [] } = store.HomeTourneysDetails
  const currentUser = prizeList?.find(item => item.userId === store.AuthDetails.userId)

  const onItemPress = useRef(item => {
    navigation.navigate('LobbyWinnersModal', { winnerId: item.userId, userName: item.userName })
  }).current

  const renderItem = useCallback(({ item }) => {
    const winPercent = `(${fixedToDecimal((Number(item.amount) / Number(prizeAmount)) * 100, 2, false)}%)`
    const isTicket = parentTourneyDetails?.length && Number(item.amount) === 1
    return (
      <View style={styles.ItemContainer}>
        <CardView
          style={styles.CardContainer}
          isTouchable={!!item.userId}
          onPress={() => onItemPress(item)}
        >
          <View style={styles.FistItemRowContent}>
            {(item.label === 1 && <CustomImage source={gobletGold} style={styles.IconLarge} />) ||
                (item.label === 2 && <CustomImage source={gobletSilver} style={styles.IconLarge} />) ||
                (item.label === 3 && <CustomImage source={gobletBronze} style={styles.IconLarge} />) || (
              <Text style={styles.TextPrimary}>{item.rank}</Text>
            )}
          </View>
          <View style={styles.SecondItemRowContent}>
            <Text style={styles.TextPrimary}>{item.userName || '-'}</Text>
          </View>
          {isTicket
            ? (
              <View style={styles.ThirdItemRowContent}>
                <Icon name={'my-tickets'} size={16} color={colors.palette.black} style={styles.MoneyIconStyle} />
                <Text style={styles.TextPrimaryBlack}>Ticket</Text>
              </View>
            )
            : (
              <View style={styles.ThirdItemRowContent}>
                <CustomImage source={moneyIcon} style={styles.MoneyIconStyle} />
                <Text style={styles.TextPrimaryBlack}>{`${convertNumberToCommasKLC(
                  +item.amount,
                  true,
                  false,
                  true,
                )}`}</Text>
                <Text style={styles.TextPrimaryPercent}>{`${`${winPercent}` || ''}`}</Text>
              </View>
            )
          }
        </CardView>
      </View>
    )
  }, [prizeAmount])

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
                <Text style={styles.TextHeadline}>{prizeList?.length || 0}</Text>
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
    const winPercent = `(${fixedToDecimal((Number(currentUser.amount) / Number(prizeAmount)) * 100, 2, false)}%)`
    const isTicket = parentTourneyDetails?.length && Number(currentUser.amount) === 1
    return (
      <TouchableOpacity style={styles.ListFooterContainer} activeOpacity={0.8} onPress={() => onItemPress(currentUser)}>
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
          <View style={styles.FistItemRowContent}>
            {(currentUser.label === 1 && <CustomImage source={gobletGold} style={styles.IconLarge} />) ||
            (currentUser.label === 2 && <CustomImage source={gobletSilver} style={styles.IconLarge} />) ||
            (currentUser.label === 3 && <CustomImage source={gobletBronze} style={styles.IconLarge} />) || (
              <Text style={styles.LinearGradientText}>{currentUser.rank}</Text>
            )}
          </View>
          <View style={styles.SecondItemRowContent}>
            <Text style={styles.LinearGradientText}>{currentUser.userName || '-'}</Text>
          </View>
          {isTicket
            ? (
              <View style={styles.ThirdItemRowContent}>
                <Icon name={'my-tickets'} size={16} color={colors.palette.white} style={styles.MoneyIconStyle} />
                <Text style={styles.LinearGradientText}>Ticket</Text>
              </View>
            )
            : (
              <View style={styles.ThirdItemRowContent}>
                <CustomImage source={moneyIcon} style={styles.MoneyIconStyle} />
                <Text style={styles.LinearGradientText}>{`${convertNumberToCommasKLC(
                  +currentUser.amount,
                  true,
                  false,
                  true,
                )}`}</Text>
                <Text style={styles.LinearGradientPercent}>{`${`${winPercent}` || ''}`}</Text>
              </View>
            )
          }
        </View>
      </TouchableOpacity>
    )
  }

  const getItemLayout = useRef((data, index) => ({ length: ITEMS_HEIGHT, offset: ITEMS_HEIGHT * index, index })).current

  const keyExtractor = useRef((item, index) => String(item.rank) + index).current

  return (
    <View style={styles.Container}>
      <FlatList
        data={prizeList}
        ListHeaderComponent={renderHeader}
        getItemLayout={getItemLayout}
        renderItem={renderItem}
        keyExtractor={keyExtractor}
        contentContainerStyle={styles.FlatListContentContainer}
        ListEmptyComponent={
          <View style={styles.EmptyList}>
            <Text style={styles.TextPrimaryBlack}>No prizes yet</Text>
          </View>
        }
      />
      {currentUser && renderListFooter()}
    </View>
  )
})
