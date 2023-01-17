import React from 'react'
import { View } from 'react-native'

import { images, formatDate, convertNumberToCommasKLC } from '@utils'
import { useStores } from '@models'
import { GameVariants } from '@constants'
import { CustomLottieView } from '@components'

import { CustomImageBackground, CustomText } from '../../../custom-native-components'
import { CustomFastImage } from '../../../custom-fast-image'
import { cardDecks } from '../../../icon-card/assets'
import { PokerShuffledUnderline } from '../poker-shuffled-underline'

import { styles } from './poker-shuffled-best-hand-won.styles'

const SIZE_RATIO = 0.85
const CARD_WIDTH = 35 * SIZE_RATIO
const CARD_HEIGHT = 50 * SIZE_RATIO
const CARD_DECK = 'classic'

const Card = ({ deck, card, containerStyle }) => {
  return (
    <CustomFastImage
      resizeMode={'contain'}
      style={[{ height: CARD_HEIGHT, width: CARD_WIDTH }, containerStyle]}
      source={cardDecks.line[deck][card]}
    />
  )
}

export const PokerShuffledBestHandWon = () => {

  const store = useStores()

  const { careerStatsCash } = store.PokerShuffledStore
  const { wonAmount, holeCards, tableCards, tableCardsRit, date, miniGameTypeId } = careerStatsCash?.bestHand || {}

  return (
    <View style={styles.Container} pointerEvents={'none'}>

      <CustomFastImage
        style={styles.BackgroundImage}
        resizeMode={'cover'}
        source={images.poker_shuffled_background_hearts}
      />

      <CustomImageBackground
        style={styles.ImageBackground}
        resizeMode={'contain'}
        source={images.poker_shuffled_background_heart_rays_top}
      >
        <CustomLottieView
          source={require('./shuffled-chest.json')}
          resizeMode={'contain'}
          style={styles.TreasureChest}
          loop={true}
          autoPlay={true}
        />
        <CustomText style={styles.Amount}>₹{convertNumberToCommasKLC(wonAmount, false, true)}</CustomText>
      </CustomImageBackground>
      <View style={styles.HandContainer}>
        <View style={styles.HoleCardsContainer}>
          {
            holeCards?.map((card, index) => {
              return (
                <Card
                  key={card}
                  deck={CARD_DECK}
                  card={card}
                  containerStyle={{ left: (CARD_WIDTH / 2) - (CARD_WIDTH / 2 * index * ((holeCards.length - 2) / 6)) }}
                />
              )
            })
          }
        </View>
        <View style={styles.CardSection}>
          <View style={styles.CardsContainer}>
            {
              tableCards?.map(card => {
                return (
                  <Card
                    key={card}
                    deck={CARD_DECK}
                    card={card}
                    containerStyle={styles.TableCards}
                  />
                )
              })
            }
          </View>
          <View style={styles.CardsContainer}>
            {
              tableCardsRit?.map(card => (
                <Card
                  key={card}
                  deck={CARD_DECK}
                  card={card}
                  containerStyle={styles.TableCards}
                />
              ))
            }
          </View>
        </View>
      </View>

      <CustomText style={styles.HeaderText}>BIGGEST HAND WON</CustomText>

      <PokerShuffledUnderline icon={'heart'} />

      <CustomText style={styles.NormalText}>
        Your <CustomText style={styles.HighlightedText}>biggest hand</CustomText> in 2022{'\n'}
        was played on{'\n'}
        <CustomText style={styles.HighlightedText}>{formatDate(date, 'Do MMM\'YY')} in {GameVariants[miniGameTypeId]?.toUpperCase() || ''}</CustomText>{'\n'}
      </CustomText>

    </View>
  )
}
