import React, { FunctionComponent, memo } from 'react'
import { MSiteFaq } from '../m-site-faq'
import { MSiteText } from '../m-site-text'
import { MSiteSectionBodyList } from '../m-site-section-body-list'
import { MSITE_SECTIONS } from '../m-site-section'
import { MSiteSectionImage } from '../m-site-section-image'
import { MSiteSectionTable } from '../m-site-section-table'
import { MSiteSectionTrophiesInfo } from '../m-site-section-trophies-info'
import { MSiteTerms } from '../m-site-terms'

export interface MSiteSectionBodyProps {
  section: any
  navigateTo: FunctionType
}

const MSiteSectionBodyComponent: FunctionComponent<MSiteSectionBodyProps> = (props) => {
  const { section, navigateTo } = props

  if (section.key) {
    switch (section.key) {
      case MSITE_SECTIONS.MAIN_TEXT:
        return <MSiteText body={section?.body} />

      case MSITE_SECTIONS.PROMO_IMAGE:
        return <MSiteSectionImage section={section} navigateTo={navigateTo} />

      case MSITE_SECTIONS.INFO_TABLE:
        return <MSiteSectionTable section={section} navigateTo={navigateTo} />
      case MSITE_SECTIONS.FAQ:
        return <MSiteFaq section={section} body={section?.body} />
      case MSITE_SECTIONS.TERMS:
        return <MSiteTerms section={section} body={section?.body} />
      case MSITE_SECTIONS.TROPHIES_INFO:
        return <MSiteSectionTrophiesInfo section={section} />
      default:
        return <MSiteSectionBodyList section={section} navigateTo={navigateTo} />
    }
  }
  return null
}

export const MSiteSectionBody = memo(MSiteSectionBodyComponent)
