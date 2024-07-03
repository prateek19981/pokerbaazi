import { MSITE_PAGES } from '../m-site-pages'
import ofpHtp from '../resources/ofp-htp.json'

export const getMSitePage = (fileName: string) => {
  switch (fileName) {
    case MSITE_PAGES.OFP_HTP:
      return ofpHtp
    default:
      return {}
  }
}
