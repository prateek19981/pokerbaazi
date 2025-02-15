import { getImage } from '@assets'
import { CustomImage, CustomScrollView, CustomText, CustomTouchableOpacity, CustomView, Icon, SwipeModal } from '@components'
import { colors } from '@theme'
import { deeplinkNavigate } from '@utils'
import React, { useEffect, useRef } from 'react'
import { makeStyles } from './npc-rules.modal.styles'
import { useStores } from '@models'

interface NpcRulesModalProps {
  npcRulesModalVisible: boolean
  updateNpcRulesModal: FunctionType
}

export const NpcRulesModal: React.FC<NpcRulesModalProps> = (props: NpcRulesModalProps) => {
  const { npcRulesModalVisible, updateNpcRulesModal } = props
  const store = useStores()
  const { npcConfig } = store.AppStaticConfigStore
  const { npcRulesData, priorityList } = npcConfig
  const scrollRef = useRef(null)
  const onModalHide = (): void => {
    updateNpcRulesModal(false)
  }
  const styles = makeStyles(colors)

  useEffect(() => {
    if (npcRulesModalVisible) {
      scrollRef.current?.scrollTo({ y: 0, animated: false })
    }
  }, [npcRulesModalVisible])

  const TermsComponent = () => (
    <CustomTouchableOpacity
      onPress={() =>
        deeplinkNavigate({
          redirectionType: 'WEBLINK',
          redirectionParams: {
            redirectionUrl: 'https://msite.pokerbaazi.com/npctnc?isdark=1',
            browserRedirection: 'internal',
            showHeader: '0',
            browserHeaderName: 'Term & conditions',
            backgroundColor: colors.palette.black00
          }
        })
      }
      style={styles.TermsConditionsView}
    >
      <CustomImage style={styles.TermIconStyle} source={getImage('poy_leaderboard_term_icon')} />
      <CustomView style={styles.TermTitleBox}>
        <CustomText style={styles.TermTitle}>Terms & Conditions</CustomText>
      </CustomView>
      <CustomView style={styles.InstagramViewActionArrow}>
        <Icon name={'more-arrow'} style={styles.InstagramViewActionArrowImg} size={12} color={colors.palette.white} />
      </CustomView>
    </CustomTouchableOpacity>
  )

  const RankPriority = (): React.JSX.Element => (
    <CustomView style={styles.MedalContainer}>
      {priorityList.map((item) => (
        <CustomText style={[styles.InfoPoints, styles.PaddingTop]} key={item.index}>
          {item.text}
        </CustomText>
      ))}
    </CustomView>
  )

  const getComponent = (component: string): React.JSX.Element | null => {
    if (component === 'rankPriority') return <RankPriority />
    return null
  }
  return (
    <SwipeModal
      tag={'ClaimDialog'}
      isVisible={npcRulesModalVisible}
      onBackdropPress={onModalHide}
      slideDirection={'bottom'}
      animationOffset={-500}
      showHeader={false}
      onModalClosing={onModalHide}
      enableSwipe={false}
      containerStyle={styles.InfoModalContainer}
    >
      <CustomView style={styles.MainContainer}>
        <CustomView style={styles.Dragger} />
        <CustomView style={styles.HeaderContainer}>
          <CustomImage source={getImage('image_orange_warning')} style={styles.Icon} />
          <CustomView style={styles.HeaderTextContainer}>
            <CustomText style={styles.HeaderText}>National Poker Champion Playbook</CustomText>
          </CustomView>
        </CustomView>
        <CustomView>
          <CustomScrollView ref={scrollRef} style={styles.ScrollViewContainer} showsVerticalScrollIndicator={false}>
            {npcRulesData.map((item) => (
              <CustomView style={styles.InfoContainer} key={item.id}>
                {item.header && <CustomText style={styles.InfoHeader}>{item.header}</CustomText>}

                {item.points?.map((point) => {
                  const { subComponent } = point

                  return (
                    <CustomView key={point.id}>
                      <CustomView style={styles.PointsContainer}>
                        <CustomText style={styles.Dot}>•</CustomText>
                        <CustomText style={styles.InfoPoints}>{point.text}</CustomText>
                      </CustomView>
                      {subComponent && getComponent(subComponent)}
                    </CustomView>
                  )
                })}
              </CustomView>
            ))}
            <TermsComponent />
          </CustomScrollView>
        </CustomView>
      </CustomView>
    </SwipeModal>
  )
}
