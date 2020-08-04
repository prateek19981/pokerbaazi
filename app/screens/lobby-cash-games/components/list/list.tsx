import React, { useCallback, useEffect, useRef, useState } from "react";
import { Text, View } from "react-native";

import { listStyles as styles } from "./list.styles";
import { ListItem } from "..";
import { LobbyCashGamesItemInterface } from "../list-item/list-item.props";
import { AnimatedFlatList, PlaceholderContainer } from "../../../../components";
import device from "../../../../utils/device";
import { useStores } from "../../../../models";
import { observer } from "mobx-react-lite";

const listData = require("./assets/data.json");

const width = device.screenWidth;
const ITEM_HEIGHT = 108;
const numberOfPlaceholders = 8;
const placeholdersData = new Array(numberOfPlaceholders).fill(0).reduce((result, item, index) => {
  const offset = index * ITEM_HEIGHT;
  result.push(
    { height: 21, width: 80, top: offset - 5, left: 10 },
    { height: 16, width: 80, top: offset + 34, left: 16 },
    { height: 16, width: 80, top: offset + 34, left: width / 2 - 20 - 16 },
    { height: 16, width: 80, top: offset + 34, left: width / 2 + (width - 64) / 3 - 20 - 16 - 10 },
    { height: 12, width: 60, top: offset + 58, left: 16 },
    { height: 12, width: 60, top: offset + 58, left: width / 2 - 20 - 16 },
    { height: 12, width: 60, top: offset + 58, left: width / 2 + (width - 64) / 3 - 20 - 16 - 10 }
  );
  return result;
}, []);

export interface LobbyCashGamesListProps {
  showModal: boolean
  connected: boolean
}

const ListComponent: React.FunctionComponent<LobbyCashGamesListProps> = observer(props => {
  const { showModal, connected } = props;
  const { CashGameStore } = useStores();
  const { isLoading, list: filteredList } = CashGameStore;
  const [isRefreshing, setRefreshing] = useState(false);
  const [isShimmerFinished, setShimmerFinished] = useState(false);

  useEffect(() => {
    CashGameStore.getCashGameList(1);
    return () => {
    };
  }, []);

  const info = useRef({
    isLoading,
    isRefreshing,
    showModal,
    connected
  });

  info.current.isLoading = isLoading;
  info.current.isRefreshing = isRefreshing;
  info.current.showModal = showModal
  info.current.connected = connected

  const onTap = useCallback((item: LobbyCashGamesItemInterface) => {
    console.warn('item', item)
  }, [])

  const onAnimationFinished = useCallback(() => {
    setShimmerFinished(true)
  }, [])

  const onRefresh = () => {
    console.warn('onRefresh')
  }

  const renderListItem = useCallback(({ item }) => {
    return <ListItem item={item} onTap={onTap}/>;
  }, [])

  return (
    <View style={styles.Wrapper}>
      <AnimatedFlatList
        isEmptyList={!filteredList.length && !isShimmerFinished}
        shouldAnimate={!isLoading && !isRefreshing && isShimmerFinished}
        itemHeight={ITEM_HEIGHT}
        layoutMargin={12}
        contentContainerStyle={styles.FlatList}
        data={filteredList}
        bounces={true}
        overScrollMode={'always'}
        scrollPosition={null}
        scrollEnabled={!(isRefreshing || isLoading)}
        renderItem={renderListItem}
        refreshing={isRefreshing}
        onRefresh={onRefresh}
        ListEmptyComponent={!isLoading && <Text>No tables match your filter criteria.</Text>}
        scrollEventThrottle={16}
        ListHeaderComponentStyle={styles.FlatListHeader}
        ListHeaderComponent={
          <PlaceholderContainer
            onAnimationFinished={onAnimationFinished}
            containerStyle={styles.Placeholder}
            visible={isRefreshing || isLoading}
            placeholders={placeholdersData}
            itemsOnOneTile={7}
            tileHeight={ITEM_HEIGHT}
          />
        }
      />
    </View>
  )
})

export const List: React.FunctionComponent<LobbyCashGamesListProps> = ListComponent;
