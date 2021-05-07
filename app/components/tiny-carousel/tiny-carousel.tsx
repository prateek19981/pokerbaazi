import * as React from 'react'
import { memo, useCallback } from 'react'
import { Dimensions, View, ViewStyle, TouchableOpacity } from 'react-native'
import { CardView, Carousel, Pagination } from '@components'
import { styles } from './tiny-carousel.styles'
import LinearGradient from 'react-native-linear-gradient'
import { CustomImage } from '../custom-image/custom-image'
import { images, deeplinkNavigate } from '@utils'
import { colors } from '@theme'
import { useNavigation, useIsFocused } from '@react-navigation/native'

const banner = images['image_banner']

export interface TinyCarouselProps {
  style?: ViewStyle | Array<ViewStyle>
  text?: string
  tournamentBanners?: any
}

const TinyCarouselComponent: React.FunctionComponent<TinyCarouselProps> = (props) => {
  const width = Dimensions.get('window').width
  const navigation = useNavigation()
  const isFocused = useIsFocused()
  const renderTinyItem = ({ item }) => (
    <View style={styles.CardViewContainer}>
      <View style={styles.CardView}>
        <LinearGradient colors={[colors.palette.greyBB, colors.palette.grey9E]}
          style={styles.CardViewGradient}
        />
        {item && !!item?.imageUri && (
          <TouchableOpacity onPress={() => deeplinkNavigate(navigation, item, true)} activeOpacity={0.6} style={styles.CardViewImage}>
            <CustomImage resizeMode={'cover'} source={{ uri: item.imageUri }} style={styles.CardViewImage}/>
          </TouchableOpacity>
        )}
      </View>
    </View>
  )

  const renderTinyPagination = useCallback(
    ({ data, animatedIndex }) => {
      return (<View style={styles.PaginationContainer}>
        <Pagination animatedIndex={animatedIndex} total={data.length} />
      </View>)
    },
    [],
  )

  return (
    <Carousel
      loop
      autoplay={isFocused}
      interval={5000}
      width={width}
      itemWidth={width}
      data={props.tournamentBanners}
      renderItem={renderTinyItem}
      renderPagination={renderTinyPagination}
    />
  )
}

export const TinyCarousel = memo(TinyCarouselComponent)
