import React, { FunctionComponent, useEffect, useState } from 'react'
import { colors } from '@theme'
import { getImage } from '@assets'
import { styles } from './empty-component.styles'
import { CustomFastText, CustomImage, CustomShimmerPlaceholder, CustomTouchableOpacity, CustomView, Icon } from '@components'
import { observer } from 'mobx-react-lite'
import { useNavigation } from '@react-navigation/core'
import { useStores } from '@models'
import { PtActiveTargetItemType } from '../../../../types/personalised-targets'

interface EmptyComponentProps {
  title: string
  subTitle?: string
  showNavigationOptions: boolean
}

interface ButtonConfigMap {
  title: string
  imageUrl: string
  screenName: string
  visible: boolean
}

interface ButtonDataProps {
  data: ButtonConfigMap
  navigateToSections: (data: string) => void
}

const defaultBtnConfig = [{
  title: 'Complete missions to earn tickets.',
  imageUrl: 'image_active_tickets_missions_icon',
  screenName: 'PersonalisedTargetV2',
  visible: false
},
{
  title: 'Play satellites to unlock ticket.',
  imageUrl: 'image_active_tickets_satty_icon',
  screenName: 'HomeTourney',
  visible: true
},
{
  title: 'Deposit Now and claim free tickets.',
  imageUrl: 'image_active_tickets_deposit_icon',
  screenName: 'CashierOffers',
  visible: false
},
{
  title: 'Win tickets via task rewards.',
  imageUrl: 'image_active_tickets_rewards_icon',
  screenName: 'Missions',
  visible: false
}]

const Button: FunctionComponent<ButtonDataProps> = (props) => {
  const { data, navigateToSections } = props
  if (!data.visible) return null
  return (
    <CustomTouchableOpacity style={styles.BottomBtns} onPress={() => navigateToSections(data.screenName)}>
      <CustomView style={styles.LeftSection}>
        <CustomImage source={getImage(data.imageUrl)} resizeMode="contain" style={styles.ButtonImage} />
        <CustomFastText style={styles.BtnText}>{data.title}</CustomFastText>
      </CustomView>
      <Icon name="ios-arrow-forward" color={colors.palette.black} size={10} />
    </CustomTouchableOpacity>
  )
}

export const EmptyComponent: FunctionComponent<EmptyComponentProps> = (props) => {
  const { title, subTitle, showNavigationOptions } = props
  const navigation = useNavigation()
  const store = useStores()
  const [btnConfigMap, setBtnConfigMap] = useState<ButtonConfigMap[]>([])
  const [loading, setLoading] = useState<boolean>(false)

  useEffect(() => {
    if (!showNavigationOptions) return;
    (async (): Promise<void> => {
      const updatedBtnConfigMap = defaultBtnConfig.map(btn => ({
        ...btn,
        visible: false
      }))
      setLoading(true)
      const [result, activeMissions, promoCodes] = await Promise.all([
        store.PersonalisedTargetStoreV2.getPersonalisedTargets('active'),
        store.MissionsStore.fetchActiveMissions(),
        store.PromoCardStore.getPromoCodes('MyTicketDetailsV2', 'all', true)
      ])

      const activeTargets = result?.activeTargets as PtActiveTargetItemType[]

      updatedBtnConfigMap[1].visible = true

      if (activeTargets?.some(target => target.totalPrize?.ticketAmount > 0)) {
        updatedBtnConfigMap[0].visible = true
      }

      if (activeMissions?.some(mission => mission.tournamentTypeId)) {
        updatedBtnConfigMap[3].visible = true
      }

      if (promoCodes?.some(code => code.tournamentName)) {
        updatedBtnConfigMap[2].visible = true
      }

      setBtnConfigMap(updatedBtnConfigMap)
      setLoading(false)
    })()
  }, [showNavigationOptions])

  if (loading) {
    return <CustomShimmerPlaceholder count={7} style={styles.ShimmerPlaceholder} containerStyle={styles.ShimmerPlaceholderContainer} />
  }

  return (
    <CustomView style={styles.Container}>
      <CustomView style={styles.TopContainer}>
        <CustomImage source={getImage('image_empty_section')} resizeMode="contain" style={styles.TicketImage} />
        <CustomView style={styles.EmptyTextContainer}>
          <CustomFastText style={styles.EmptyText}>{title}</CustomFastText>
          {subTitle ? <CustomFastText style={styles.EmptyDescription}>{subTitle}</CustomFastText> : null}
        </CustomView>
      </CustomView>

      {showNavigationOptions && (
        <>
          <CustomFastText style={styles.EarnText}>Earn Tickets</CustomFastText>
          <CustomView style={styles.ButtonsContainer}>
            {btnConfigMap.map((item, idx) => (
              <Button
                key={idx}
                data={item}
                navigateToSections={(data: string) => navigation.navigate(data)}
              />
            ))}
          </CustomView>
        </>
      )}
    </CustomView>
  )
}
