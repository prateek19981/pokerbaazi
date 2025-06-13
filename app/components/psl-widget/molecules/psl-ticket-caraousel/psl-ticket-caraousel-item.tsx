import { getImage } from '@assets'
import { BANNER_ITEM_HEIGHT, BANNER_ITEM_WIDTH, styles } from './psl-ticket-caraousel-item.styles'
import { CustomImage, CustomImageBackground, CustomPressable, CustomText, CustomView, ReanimatedCarousel } from '@components'
import { useStores } from '@models'
import React, { forwardRef, useCallback, useImperativeHandle, useRef, useState } from 'react'
import { PSLClaimModal } from '@components'
import { RootNavigation, TRACK_EVENTS, trackEventCleverTap } from '@utils'
import { PSLHomeTabName } from '@constants'

type CaraouselItemType = {
  title: string
  description: string
  image: string
}

interface IPaginationProps {
  totalLength: number
}
interface IPaginationRef {
  setActiveIndex: (number) => void
}

const CaraouselItem = ({ item }: { item: CaraouselItemType }): React.JSX.Element => (
  <CustomView style={styles.BannerItem}>
    <CustomView style={styles.BannerTextView}>
      <CustomText style={styles.BannerTitle} numberOfLines={2}>
        {item.title}
      </CustomText>
      <CustomText style={styles.BannerDesc} numberOfLines={2}>
        {item.description}
      </CustomText>
    </CustomView>
    <CustomImage style={styles.BannerImage} source={getImage(item.image)} />
  </CustomView>
)

const Pagination = forwardRef(({ totalLength }: IPaginationProps, ref) => {
  const [activeIndex, setActiveIndex] = useState(0)
  const paginationArr = Array.from({ length: totalLength })

  useImperativeHandle(ref, () => ({ setActiveIndex }))

  const renderPaginationBlock = useCallback(
    (_: any, index: number) => {
      const isActive = index === activeIndex
      return (
        <CustomView key={index} style={isActive ? styles.ActivePage : styles.PaginationDot}>
          {isActive && <CustomText style={styles.ActivePageText}>{`${index + 1}/${totalLength}`}</CustomText>}
        </CustomView>
      )
    },
    [activeIndex]
  )

  return <CustomView style={styles.PaginationView}>{paginationArr.map(renderPaginationBlock)}</CustomView>
})

export const PSLTicketCaroausel = () => {
  const stores = useStores()
  const ticketCarousalConfig = stores.AppStaticConfigStore.pslConfig?.widgets?.claimTicketCarousal ?? {}

  const activeIndexRef = useRef<number>(0)
  const paginationRef = useRef<IPaginationRef>(null)

  const onClaimTicket = useRef(async () => {
    await stores.PSLStore.getPSLData()
    stores.ToasterStore.removeBottomSheetDialog('PSLClaimTicketModal')
  }).current

  const goToHome = useRef(() => {
    trackEventCleverTap(TRACK_EVENTS.PSL_CLAIM, stores.AuthStore, {
      button_name: 'primary_pslHome_click'
    })
    RootNavigation.navigate('PSL', {
      screen: PSLHomeTabName.Overview
    })
  }).current

  const onPress = (): void => {
    trackEventCleverTap(TRACK_EVENTS.PSL_CLAIM, stores.AuthStore, {
      button_name: 'claim_tickets_click'
    })
    stores.ToasterStore.showBottomSheetDialog({
      id: 'PSLClaimTicketModal',
      children: <PSLClaimModal onSuccess={onClaimTicket} />,
      handleComponent: null,
      backgroundStyle: { backgroundColor: 'transparent' },
      snapPoints: [580]
    })
  }

  const renderItem = useRef(({ item }: { item: CaraouselItemType }) => <CaraouselItem item={item} />).current

  const onProgressChange = useRef((_: number, currentProgress: number) => {
    const activeIdx = Math.round(currentProgress) % ticketCarousalConfig?.items?.length
    if (activeIndexRef.current !== activeIdx) {
      activeIndexRef.current = activeIdx
      paginationRef.current?.setActiveIndex(activeIdx)
    }
  }).current

  return (
    <CustomView style={styles.ItemContainer}>
      <CustomImageBackground source={getImage('psl_widget_bg_image2')}>
        <ReanimatedCarousel
          data={ticketCarousalConfig.items}
          renderItem={renderItem}
          loop={true}
          autoPlay={true}
          width={BANNER_ITEM_WIDTH}
          height={BANNER_ITEM_HEIGHT}
          autoPlayInterval={2000}
          onProgressChange={onProgressChange}
        />
        <Pagination ref={paginationRef} totalLength={ticketCarousalConfig.items?.length} />
        <CustomView style={styles.ButtonRow}>
          <CustomPressable style={[styles.ButtonStyle, styles.SecondaryButton]} onPress={goToHome}>
            <CustomText style={[styles.ButtonText, styles.SecondaryButtonText]}>{ticketCarousalConfig.secondaryCtaText}</CustomText>
          </CustomPressable>
          <CustomPressable style={styles.ButtonStyle} onPress={onPress}>
            <CustomText style={styles.ButtonText}>{ticketCarousalConfig.ctaText}</CustomText>
          </CustomPressable>
        </CustomView>
      </CustomImageBackground>
    </CustomView>
  )
}
