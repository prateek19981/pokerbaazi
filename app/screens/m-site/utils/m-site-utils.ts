import { MSITE_PAGES } from '../m-site-pages'
import ofpHtp from '../resources/ofp-htp.json'
import splashHtp from '../resources/splash-the-pot-m-site.json'

export const getMSitePage = (fileName: string) => {
  switch (fileName) {
    case MSITE_PAGES.OFP_HTP:
      return ofpHtp
    case MSITE_PAGES.SPLASH_THE_POT:
      return splashHtp
    default:
      return {}
  }
}
