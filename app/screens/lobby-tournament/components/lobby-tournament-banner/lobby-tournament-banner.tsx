import * as React from 'react'
import { Dimensions, Image, View, ViewStyle } from "react-native";
import { useObserver } from 'mobx-react-lite'
import { CardView, Carousel, Pagination } from "../../../../components";
import { useCallback } from "react";
import styles from './lobby-tournament-banner.styles'

export interface LobbyTournamentBannerProps {
  style?: ViewStyle | Array<ViewStyle>
  text?: string
}

const ENTRIES = ['banner-1', 'banner-2', 'banner-3']

export const LobbyTournamentBanner: React.FunctionComponent<LobbyTournamentBannerProps> = (
  props,
) => {
  const banner = require('../../assets/banner.png')
  const width = Dimensions.get('window').width

  const renderTinyItem = () => (
    <View style={styles.CardViewContainer}>
      <CardView style={styles.CardView}>
        <Image source={banner} style={styles.CardViewImage}/>
      </CardView>
    </View>
  )

  const renderTinyPagination = useCallback(({ data, animatedValue }) => (
    <Pagination animatedValue={animatedValue} total={data.length}/>
  ), [])

  return useObserver(() => (
    <Carousel
      width={width}
      itemWidth={width}
      data={ENTRIES}
      renderItem={renderTinyItem}
      renderPagination={renderTinyPagination}
    />
  ))
}
