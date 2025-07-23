import { RIT_TYPE, RIT_SPEC_TYPES, RIT_TYPE_OLD } from '@constants'
import { InfoType } from '../../poker-table-main/utils'
import { TABLE_SPECIFICATION_STATUS, TableSpecificationInterface, POKER_TABLE_SPECIFICATIONS_KEY } from './components'
import { State } from './components'

const featureStatusChecker = (tableFeature: TableSpecificationInterface, checkCondition: boolean): void => {
  tableFeature.status = checkCondition ? TABLE_SPECIFICATION_STATUS.ACTIVE : TABLE_SPECIFICATION_STATUS.INACTIVE
}

export const getTableSpecifications = (
  tableSpecificationsData: TableSpecificationInterface[],
  state: State
): TableSpecificationInterface[] => tableSpecificationsData.map((tableFeature: TableSpecificationInterface) => {
  const updatedTableFeature = { ...tableFeature }

  switch (updatedTableFeature.key) {
    case POKER_TABLE_SPECIFICATIONS_KEY.ANTI_BANKING:
      featureStatusChecker(updatedTableFeature, state?.gameAntiBankingTime ?? false)
      if (updatedTableFeature.extraInfo) {
        updatedTableFeature.extraInfo.TIME.value = `${state?.gameAntiBankingTime} MIN`
      }
      break

    case POKER_TABLE_SPECIFICATIONS_KEY.CHIPS_OFFLOAD:
      featureStatusChecker(updatedTableFeature, (state.gameTransferLimit && state.chipsOffloadEnabled) || false)
      if (updatedTableFeature.extraInfo) {
        updatedTableFeature.extraInfo.WINNINGS_TRANSFER_LIMIT.value = `${state.gameTransferLimit}BB`
      }
      break

    case POKER_TABLE_SPECIFICATIONS_KEY.RUN_IT_MULTIPLE_TIMES:
      // eslint-disable-next-line no-case-declarations
      const isActive = !state.isInteractiveRitEnabled
        ? state.gameRitAllowed
        : (!state.ngeGameConfig?.isRunItOnce
          || state.ngeGameConfig?.isRit
          || !!state.ngeGameConfig?.isRit2
        )
        && !state?.ngeGameConfig?.isDoubleBoard
        && !(
          state?.ngeGameConfig.handsInBombpot === 1 &&
          state?.ngeGameConfig.isFixedHandBombpot &&
          state?.ngeGameConfig.bombpotInducesDoubleBoard
        )
      featureStatusChecker(
        updatedTableFeature,
        isActive
      )
      if (updatedTableFeature.extraInfo && state.isInteractiveRitEnabled) {
        updatedTableFeature.extraInfo.TABLE_TYPE.value = state.isNewEvIRitUiEnabled
          ? state?.ngeGameConfig.isRit2
            ? RIT_TYPE.RIT_PLUS_1
            : state?.ngeGameConfig.isRit
              ? RIT_TYPE.RIT
              : (state?.ngeGameConfig?.iRitOptions?.length ?? 3) === 2 && state.isNewEvIRitUiEnabled ?
                `${state?.ngeGameConfig?.iRitOptions?.map(option => RIT_SPEC_TYPES[option]).join(', ')}`
                : RIT_TYPE.INTERACTIVE
          : state?.ngeGameConfig.isRit2
            ? RIT_TYPE_OLD.RIT_PLUS_1
            : state?.ngeGameConfig.isRit
              ? RIT_TYPE_OLD.RIT
              : RIT_TYPE_OLD.INTERACTIVE

        const MIN_POT = {
          key: 'Minimum Pot',
          value: `${state?.ngeGameConfig?.minPotRit}BB`
        }
        if (state?.isNewEvIRitUiEnabled) {
          updatedTableFeature.isNewSpecification = true
          if (state?.ngeGameConfig?.minPotRit) {
            updatedTableFeature.potInfo = {
              MIN_POT: {
                ...MIN_POT,
                desc: `Under ${state?.ngeGameConfig?.minPotRit}BB pot, player(s) won't be shown Interactive RIT options`
              }
            }
          }
          if (state?.ngeGameConfig?.upperThresholdPotRit && (state?.ngeGameConfig?.upperThresholdPotRit ?? 0) >= (state?.ngeGameConfig?.minPotRit ?? 0)) {
            updatedTableFeature.upperThreshold = {
              UPPER_THRESHOLD: {
                key: 'Upper Threshold',
                value: `${state?.ngeGameConfig?.upperThresholdPotRit}BB`,
                desc: `For a pot greater than ${state?.ngeGameConfig?.upperThresholdPotRit}BB, player(s) will always be shown Interactive RIT options`
              }
            }
          }
          if (isActive) {
            if (!state.ngeGameConfig?.isRit && !state.ngeGameConfig?.isRit2 && updatedTableFeature.contents?.length && (state?.ngeGameConfig?.iRitOptions?.length ?? 3) === 2) {
              updatedTableFeature.content = ''
              updatedTableFeature.contents = updatedTableFeature.contents?.filter((_, index) => state?.ngeGameConfig?.iRitOptions?.includes(`${index - 1}`) || index === 0 || index === (updatedTableFeature.contents?.length ?? 0) - 1)
              const lastContentIndex = (updatedTableFeature.contents?.length ?? 0) - 1
              if (!state?.ngeGameConfig?.iRitOptions?.includes('0')) {
                const changedDefault = updatedTableFeature.contents[lastContentIndex].description.replace('once', 'twice')
                updatedTableFeature.contents[lastContentIndex].description = changedDefault
              } else {
                const changedDefault = updatedTableFeature.contents[lastContentIndex]?.description?.replace('twice', 'once')
                updatedTableFeature.contents[lastContentIndex].description = changedDefault
              }
            } else if (state.ngeGameConfig?.isRit2) {
              updatedTableFeature.content = ''
              updatedTableFeature.contents = [
                {
                  description: 'When players are all-in before the river, the remaining community cards are dealt twice.'
                },
                {
                  description: updatedTableFeature?.contents?.[3]?.description ?? ''
                }
              ]
            } else if (state.ngeGameConfig?.isRit) {
              updatedTableFeature.content = 'When players are all-in before the river, the remaining community cards are dealt twice.'
              updatedTableFeature.contents = []
            }
          }
        } else if (state?.ngeGameConfig?.minPotRit) {
          updatedTableFeature.extraInfo.MIN_POT = MIN_POT
        }

        if (updatedTableFeature.knowMore) {
          updatedTableFeature.knowMore.key = state?.isNewEvIRitUiEnabled
            ? InfoType.RUN_IT_MULTIPLE_TIMES
            : state?.isInteractiveRitEnabled
              ? state?.ngeGameConfig.isRit2
                ? InfoType.INTERACTIVE_RUN_IT_TWICE
                : state?.ngeGameConfig.isRit
                  ? InfoType.RUN_IT_TWICE
                  : InfoType.RUN_IT_MULTIPLE_TIMES
              : '' as InfoType
        }
      }
      break

    case POKER_TABLE_SPECIFICATIONS_KEY.EV_CASHOUT:
      featureStatusChecker(updatedTableFeature, state?.isEvCashoutEnabled && state?.ngeGameConfig?.isEvChop || false)
      if (state?.ngeGameConfig?.isEvChop) {
        const MIN_POT = {
          key: 'Minimum Pot',
          value: `${state?.ngeGameConfig?.minPotEv}BB`
        }
        if (state?.isNewEvIRitUiEnabled) {
          updatedTableFeature.isNewSpecification = true
          updatedTableFeature.potInfo = {
            MIN_POT: {
              ...MIN_POT,
              desc: `Under ${state?.ngeGameConfig?.minPotEv}BB pot, player(s) won't be shown EV Cashout options`
            }
          }
          if ((state?.ngeGameConfig?.upperThresholdPotEv ?? 0) >= (state?.ngeGameConfig?.minPotEv ?? 0)) {
            updatedTableFeature.upperThreshold = {
              UPPER_THRESHOLD: {
                key: 'Upper Threshold',
                value: `${state?.ngeGameConfig?.upperThresholdPotEv}BB`,
                desc: `For a pot greater than ${state?.ngeGameConfig?.upperThresholdPotEv}BB, player(s) will always be shown EV options`
              }
            }
          }
        } else {
          updatedTableFeature.extraInfo = { MIN_POT }
        }
      }
      break

    case POKER_TABLE_SPECIFICATIONS_KEY.SPLASH:
      featureStatusChecker(updatedTableFeature, state?.isSplashThePotEnabled ?? false)
      break

    case POKER_TABLE_SPECIFICATIONS_KEY.STRADDLE:
      featureStatusChecker(updatedTableFeature, state?.gameStraddleAllowed)
      break

    case POKER_TABLE_SPECIFICATIONS_KEY.ANONYMOUS:
      featureStatusChecker(updatedTableFeature, state?.gameAnonymous)
      break

    case POKER_TABLE_SPECIFICATIONS_KEY.BOMB_POT:
      featureStatusChecker(updatedTableFeature, state?.gameIsBombPotEnabled ?? false)
      if (updatedTableFeature.extraInfo) {
        updatedTableFeature.extraInfo.BOMB_POT_FREQUENCY.value = state?.gameIsBombPotHandFixed
          ? `Every ${state?.gameBombPotFixedFrequency === 1 ? 'hand' : `${state?.gameBombPotFixedFrequency} hands`}`
          : 'Random'
        updatedTableFeature.extraInfo.BOMB_POT_ANTE.value =
          state?.gameBombPotMinAnte || state?.gameBombPotMaxAnte
            ? state?.gameBombPotMinAnte !== state?.gameBombPotMaxAnte
              ? `${state?.gameBombPotMinAnte}-${state?.gameBombPotMaxAnte}BB`
              : `${state?.gameBombPotMaxAnte}BB`
            : ''
      }
      break
  }

  return updatedTableFeature
})
