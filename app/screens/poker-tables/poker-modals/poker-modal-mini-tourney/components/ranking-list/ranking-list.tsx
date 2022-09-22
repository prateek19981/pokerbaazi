import React, { FunctionComponent, memo } from 'react'
import { View } from 'react-native'
import { FlatList } from 'react-native-gesture-handler'

import { CustomText, CustomTouchableOpacity } from '@components'
import { useStores } from '@models'

import { styles } from './ranking-list.styles'
import { RankingListProps } from './ranking-list.props'

const ITEM_HEIGHT = 40
// const ITEM_WIDTH = Device.screenWidth * 0.8

export const RankingList: FunctionComponent<RankingListProps> = memo((props) => {
  const { isBounty, playerEntriesList } = props
  const store = useStores()
  const table = store.PokerTables.activeTable
  const gameState = table?.c?.gameState || {}

  const ListHeader = () => {
    return (
      <View style={styles.ListHeader}>
        <CustomText style={styles.RankHeader}>Rank</CustomText>
        <CustomText style={styles.NameHeader}>Name</CustomText>
        <CustomText style={styles.ChipHeader}>Chip-stack</CustomText>
        {isBounty && (
          <CustomText style={styles.BountyHeader}>Bounty</CustomText>
        )}
      </View>
    )
  }

  const renderItems = ({ item }) => {
    const indexOfReentry = item.userName.indexOf("(")
    const isHighlight = (
      (item.userName.toLowerCase() === store.AuthStore.userNickname.toLowerCase()) ||
      (indexOfReentry > 0 && item.userName.substring(0, indexOfReentry).toLowerCase() === store.AuthStore.userNickname.toLowerCase())
    )
    return (
      <CustomTouchableOpacity style={styles.SubContainer} activeOpacity={1}>
        <CustomText style={[styles.RankLabel, isHighlight && styles.HighlightText]}>{item.rank || '-'}</CustomText>
        <CustomText style={[styles.UsernameLabel, isHighlight && styles.HighlightText]}>{item.userName || '-'}</CustomText>
        <CustomText style={[styles.WalletLabel, isHighlight && styles.HighlightText]}>{store.PokerTables.getFormattedBalance(item.walletAmount, gameState?.gameBigBlind, gameState?.isTourney) || '-'}</CustomText>
        {isBounty && <CustomText style={styles.BountyLabel}>{item.bountyAmount}</CustomText>}
      </CustomTouchableOpacity>
    )
  }

  const getItemLayout = (data, index) => {
    return { length: ITEM_HEIGHT, offset: ITEM_HEIGHT * index, index }
  }

  return (
    <>
      <ListHeader/>
      <FlatList
        data={playerEntriesList}
        keyExtractor={(item, index) => item.userName + index}
        renderItem={renderItems}
        ListEmptyComponent={() => <CustomText style={styles.EmptyList}>No records available !</CustomText>}
        initialNumToRender={8}
        style={styles.ListContainer}
        getItemLayout={getItemLayout}
        showsVerticalScrollIndicator={false}
        ListFooterComponent={<View style={styles.ListFooter}/>}
      />
    </>
  )

  // const layoutProvider = useMemo(() => new LayoutProvider(
  //   (index) => index,
  //   (type, dim) => {
  //     dim.width = ITEM_WIDTH
  //     dim.height = ITEM_HEIGHT
  //   }), [playerEntriesList])

  // return (
  //   <>
  //     <ListHeader/>
  //      <RecyclerView
  //       data={playerEntriesList}
  //       renderItem={renderItems}
  //       layoutProvider={layoutProvider}
  //       ListEmptyComponent={() =>
  //         <View style={styles.ListContainer}>
  //           <CustomText style={styles.EmptyList}>No records available !</CustomText>
  //         </View>
  //       }
  //       containerStyle={styles.ListContainer}
  //      />
  //   </>
  // )
})
