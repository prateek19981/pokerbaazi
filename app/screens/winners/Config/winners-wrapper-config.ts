// baseWinnerConfig.js
export const baseWinnerConfig = {
  WinnerScreen: {
    tournamentType: 'nps',
    tournamentName: 'ALL EVENTS 2025',
    screenBackgroundImage: '{{screenBackgroundUrl}}',
    header: {
      title: ''
    },
    topSection: {
      logo: '{{logoUrl}}',
      titleImages: {
        first: '{{titleChampionUrl}}',
        intermediate: '{{titleMedallistsUrl}}',
        last: '{{titleSummaryUrl}}'
      },
      arrowImage: 'https://mobile.alphabetabox.com/config/assets/nps/more-section-arrow.webp'
    },
    carousel: {
      cardBackgroundImage: 'https://mobile.alphabetabox.com/config/assets/nps-post-winners/nps-winner-card-bg.webp',
      share: {
        icon: 'line-share',
        iconColor: '#FFFFFF', // default value; can be overridden by PM config
        iconbackgroundColor: '#0000007A'
      },
      lastCardAvatarImage: 'https://mobile.alphabetabox.com/config/assets/nps-post-winners/nps-winner-last-avatar.webp',
      lastCardDataImage: 'https://mobile.alphabetabox.com/config/assets/nps-post-winners/nps-winner-last-card-image.webp',
      avatar: {
        borderColor: '{{primaryColor}}',
        titleColor: '{{primaryColor}}',
        subtitleColor: '{{secondaryColor}}',
        addressIcon: 'location-icon',
        addressTextColor: '{{secondaryColor}}'
      },
      dividerImage: 'https://mobile.alphabetabox.com/config/assets/nps-post-winners/nps-winner-seperator.webp',
      winningAmountContainerBackground: 'https://mobile.alphabetabox.com/config/assets/digital-cabinet/won-bg.webp',
      winningAmountTextColor: '{{primaryColor}}',
      paginationDot: {
        dotsColor: '#2F1C01'
      },
      actionButtons: {
        primaryCTA: {
          text: 'View Profile',
          backgroundColor: '',
          textColor: '{{primaryColor}}'
        },
        secondaryCTA: {
          text: 'Final Table',
          backgroundColor: '{{primaryColor}}',
          textColor: '#212427'
        }
      }
    },
    viewAll: {
      text: 'View All Events',
      textColor: '#D3D3D4',
      icon: 'more-arrow'
    }
  }
}

// simpleWinnerConfig.js
export const simpleWinnerConfig = {
  primaryColor: '#E9C372',
  secondaryColor: '#BDBDBE',
  screenBackgroundUrl:
      'https://mobile.alphabetabox.com/config/assets/nps-post-winners/nps-winner-bg.webp',
  logoUrl:
      'https://mobile.alphabetabox.com/config/assets/nps-post-winners/nps-logo.webp',
  titleChampionUrl:
      'https://mobile.alphabetabox.com/config/assets/nps-post-winners/nps-champion-text.webp',
  titleMedallistsUrl:
      'https://mobile.alphabetabox.com/config/assets/nps-post-winners/nps-medallists-text.webp',
  titleSummaryUrl:
      'https://mobile.alphabetabox.com/config/assets/nps-post-winners/nps-summary-text.webp',
  // OPTIONAL: Override nested keys if needed
  carousel: {
    share: {
      // For example, if you want a different share icon color
      iconColor: '#EEEEEE'
    }
  }
}

// deriveConfig.js
import merge from 'deepmerge' // npm install deepmerge

/**
 * Recursively replace placeholders in a value.
 * Placeholders are in the form {{key}}.
 */
const replacePlaceholders = (value, simpleConfig) => {
  if (typeof value === 'string') {
    return value.replace(/{{\s*(\w+)\s*}}/g, (_, key) => {
      if (simpleConfig[key] !== undefined) {
        return simpleConfig[key]
      } else {
        console.warn(`Warning: No value provided for placeholder "${key}".`)
        return ''
      }
    })
  } else if (Array.isArray(value)) {
    return value.map(item => replacePlaceholders(item, simpleConfig))
  } else if (value !== null && typeof value === 'object') {
    const result = {}
    for (const k in value) {
      result[k] = replacePlaceholders(value[k], simpleConfig)
    }
    return result
  }
  return value
}

/**
 * Derive the final config by:
 * 1. Replacing placeholders in the base config.
 * 2. Deep merging any nested overrides from the simple config.
 */
export const deriveConfig = (simpleConfig, baseConfig) => {
  // Step 1: Replace placeholders in the base config.
  const replacedConfig = replacePlaceholders(baseConfig, simpleConfig)

  // Step 2: Deep merge simpleConfig over replacedConfig.
  // Note: This assumes that if the PM supplies nested objects (like carousel.share),
  // they will override those specific parts.
  const finalConfig = merge(replacedConfig, simpleConfig)
  return finalConfig
}

export const fullWinnerConfig = deriveConfig(simpleWinnerConfig, baseWinnerConfig)