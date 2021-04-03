import * as React from "react"
import { View, Text, ActivityIndicator, FlatList, Image } from 'react-native'
import { useState } from 'react'
import { CardView } from '@components'
import { styles } from '../store/store.styles'
import { FilterButtons } from '../history/history'
import FocusAwareStatusBar from '../focus-aware-status-bar/focus-aware-status.bar'

export interface StoreProps {

}

/**
 * Describe your component here
 */
export const Store: React.FunctionComponent<StoreProps> = (props) => {
  const [isRefreshing, setIsRefreshing] = useState(false)
  const [isScrollLoading, setIsScrollLoading] = useState(false)

  const renderItem = ({ item, index }) => {
    return (
      <CardView style={styles.StoreContainer}>
        <View style={styles.TopContainer}>
          <Image style={styles.ImageView} source={require('./images/reward_store_banner1/reward_store_banner1.png')} resizeMode={'stretch'}/>
        </View>
        <View style={styles.StoreBody}>
          <View style={styles.StoreBodyContainer}>
            <Text style={styles.TitleText}>Apple AirPods Pro</Text>
            <Text style={styles.DescriptionText}>Active Noise Cancellation</Text>
          </View>
          <View style={styles.PriceContainer}>
            <Text style={styles.PriceText}>450</Text>
          </View>
        </View>
      </CardView>
    )
  }

  const onRefresh = async () => {
    setIsRefreshing(true)
    setIsRefreshing(false)
  }
  const renderFooterListComponent = () => {
    return (
      isScrollLoading ? <View style={styles.FooterLoader}>
        <ActivityIndicator size='large' />
      </View> : null
    )
  }

  const onEndReached = async () => {
    /*
        if (totalRecords > notifications.length) {
          ref.offset = ref.offset + 1
    */
    setIsScrollLoading(true)
    // await fetchNotifications(ScreenID, ref.offset)
    setIsScrollLoading(false)
    // }
  }

  return (
    <View style={styles.BaseContainer}>
      <FocusAwareStatusBar barStyle="dark-content" />
      <View style={{ paddingHorizontal: 10, marginTop: 10 }}>
        <FilterButtons filters={['All', 'Cash', 'Tickets', 'Gadgets', 'Package']} />
      </View>
      <View style={styles.Container}>
        <FlatList
          keyExtractor={(item) => (String(item))}
          data={[1, 2, 3]}
          renderItem={renderItem}
          onRefresh={onRefresh}
          refreshing={isRefreshing}
          // getItemLayout={getItemLayout}
          ListEmptyComponent={<View style={styles.NoStoreDataContainer}><Text>No notifications available</Text></View>}
          ListFooterComponent={renderFooterListComponent}
          onEndReached={onEndReached}
          onEndReachedThreshold={0.7}
        />
      </View>
    </View>
  )
}
