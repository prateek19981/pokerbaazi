import React, { memo } from "react"
import { View } from "react-native"
import { useNavigation } from "@react-navigation/core"
import { useStores } from "@models"
import { colors } from "@theme"
import { CustomImage, CustomFastText, CustomTouchableOpacity, TinyCarouselReanimated } from "@components"
import { APP_INBOX_MESSAGE_TYPE, CAROUSEL_HEIGHT } from "@constants"
import { Device, REDIRECTION_TYPE, deeplinkNavigate } from "@utils"
import { styles } from "./message-media-carousel.styles"
import { MessageCarouselItem, MessageMediaCarouselProps } from "../../app-inbox.props"
import { CleverTap } from "@services"
import { SnapCarousel } from "./component/snap-carousel/snap-carousel"
const panGestureHandlerProps = { activeOffsetX: [-10, 10], activeOffsetY: [-1000000, 1000000] }

export const MessageMediaCarousel = memo ((props: MessageMediaCarouselProps) => {
  const navigation = useNavigation()
  const store = useStores()
  const { isRead, id } = props

  const renderCarouselItem = ({ item }: {item: MessageCarouselItem}) => {

    const onCarouselItemPress = () => {
      const navigationItem = {
        redirectionType: REDIRECTION_TYPE.DEEPLINK,
        redirectionParams: {
          redirectionUrl: item.navigationLink
        }
      }
      CleverTap.pushInboxNotificationClicked(id)
      deeplinkNavigate(navigation, navigationItem, store)
    }

    const isCarouselWithMessage = props.type === APP_INBOX_MESSAGE_TYPE.CAROUSEL
    return (
      <CustomTouchableOpacity onPress={onCarouselItemPress} style={isRead
        ? styles.CarouselItemRead
        : styles.CarouselItemUnead
      }>
        {!isRead ? <View style={styles.UnreadDot} /> : null}

        <View style={ isCarouselWithMessage
          ? styles.CardImageContainer
          : styles.CardImageRoundContainer }>
          <CustomImage source={{ uri: item.mediaUrl }} style={styles.CardImage} />
        </View>

        {isCarouselWithMessage
          ? <View style={styles.TitleMessageContainer}>
            <View style={styles.TitleDateContainer}>
              <CustomFastText style={styles.CardTitle} numberOfLines={1}>{item.titleText}</CustomFastText>
              <View style={styles.DateContainer}>
                <CustomFastText style={styles.DateText}>{item.date}</CustomFastText>
              </View>
            </View>
            <CustomFastText style={styles.CardContent} numberOfLines={2}>{item.messageText}</CustomFastText>
          </View>
          : null
        }
      </CustomTouchableOpacity>
    )
  }

  if (props.mediaData.length > 0) {

    const carouselHeight = CAROUSEL_HEIGHT[props.type]
    return Device.isAndroid ? (
      <View style={styles.CarouselContainer}>
        <TinyCarouselReanimated
          panGestureHandlerProps={panGestureHandlerProps}
          items={props.mediaData}
          height={carouselHeight}
          width={Device.screenWidth}
          renderItem={renderCarouselItem}
          paginationDotStyle={styles.PaginationDotStyle}
          paginationDotActiveScale={1.5}
          paginationDotInactiveScale={1.5}
          paginationInactiveOpacity={1}
          paginationActiveColor={colors.palette.blue04}
          paginationInactiveColor={colors.palette.greyD3D}
        />
      </View>
    ) : (
    <SnapCarousel
      renderCarouselItem={renderCarouselItem}
      data={props.mediaData}
      paginationDotStyle={styles.PaginationDotStyle}
      paginationDotActiveScale={1.5}
      paginationDotInactiveScale={1.5}
      paginationInactiveOpacity={1}
      paginationActiveColor={colors.palette.blue04}
      paginationInactiveColor={colors.palette.greyD3D}
      />
    )
  }

  return null
})
