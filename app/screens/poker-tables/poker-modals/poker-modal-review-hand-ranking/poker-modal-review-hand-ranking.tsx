import React, { forwardRef, useImperativeHandle, useRef } from 'react'
import { Text } from 'react-native'

import { CustomImageBackground, SwipeModal } from '@components'
import { colors } from '@theme'

import { styles } from './poker-modal-review-hand-ranking.styles'
import { observer } from 'mobx-react-lite'
import { translate } from '@translate'
import { images } from '@utils'
import { useStores } from '@models'
import { AppLanguage } from '../../../../models/app-state'

interface ReviewHandRankingProps {
}

export const PokerModalReviewHandRanking = observer(
  forwardRef((props: ReviewHandRankingProps, ref) => {
    const store = useStores()

    const { appLanguage } = store.AppStateStore
    const reviewHandRankingRef = useRef(null)

    const show = useRef(() => {
      reviewHandRankingRef.current?.show()
    }).current

    const hide = useRef(() => {
      reviewHandRankingRef.current?.hide()
    }).current

    useImperativeHandle(ref, () => ({ show, hide }))

    return (
      <SwipeModal
        tag={'PokerModalReviewHandRanking'}
        ref={reviewHandRankingRef}
        animationOffset={-500}
        modalStyle={styles.Modal}
        showHeader={false}
        avoidKeyboard={true}
        keyboardVerticalOffset={-140}
        enableSwipe={false}
        backdropColor={colors.transparent}
        containerStyle={styles.Container}
        slideDirection={'bottom'}
      >
        <CustomImageBackground source={images['image_review_hand_ranking']} resizeMode={'contain'} style={styles.TextContainer}>
          <Text style={styles.HandRankingText}>
            {translate(appLanguage === AppLanguage.HINDI ? 'tutorial.reviewHandRankingInHindi' : 'tutorial.reviewHandRankingInEnglish')}
          </Text>
        </CustomImageBackground>
      </SwipeModal>
    )
  }),
)
