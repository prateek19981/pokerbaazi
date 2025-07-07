import { MSITE_PAGES } from '../m-site-pages'

let ofpHtp = null
let splashHtp = null
let skillScoreMSite = null
let poyPointsMSite = null
let trophyCabinetMsite = null
let interactiveRitHtp = null
let evCashoutNewUserMSite = null
let bubbleProtectionMSite = null
let tourneyQualifiersMsite = null
let blindRollbackMSite = null

export const getMSitePage = (fileName: string) => {
  switch (fileName) {
    case MSITE_PAGES.OFP_HTP:
      if (ofpHtp === null) {
        ofpHtp = require('../resources/ofp-htp.json')
      }
      if (ofpHtp) {
        return ofpHtp
      }
      break
    case MSITE_PAGES.INTERACTIVE_RIT:
      if (interactiveRitHtp === null) {
        interactiveRitHtp = require('../resources/interactive-rit-m-site.json')
      }
      if (interactiveRitHtp) {
        return interactiveRitHtp
      }
      break
    case MSITE_PAGES.SPLASH_THE_POT:
      if (splashHtp === null) {
        splashHtp = require('../resources/splash-the-pot-m-site.json')
      }
      if (splashHtp) {
        return splashHtp
      }
      break
    case MSITE_PAGES.SKILL_SCORE_HTP:
      if (skillScoreMSite === null) {
        skillScoreMSite = require('../resources/skill-score-m-site.json')
      }
      if (skillScoreMSite) {
        return skillScoreMSite
      }
      break
    case MSITE_PAGES.POY_POINTS_HTP:
      if (poyPointsMSite === null) {
        poyPointsMSite = require('../resources/poy-points-m-site.json')
      }
      if (poyPointsMSite) {
        return poyPointsMSite
      }
      break
    case MSITE_PAGES.TROPHY_CABINET:
      if (trophyCabinetMsite === null){
        trophyCabinetMsite = require('../resources/trophy-cabinet-m-site.json')
      }
      if (trophyCabinetMsite){
        return trophyCabinetMsite
      }
      break
    case MSITE_PAGES.EV_CASHOUT_NEW_USER:
      if (evCashoutNewUserMSite === null) {
        evCashoutNewUserMSite = require('../resources/ev-cashout-new-user-m-site.json')
      }
      if (evCashoutNewUserMSite) {
        return evCashoutNewUserMSite
      }
      break
    case MSITE_PAGES.BUBBLE_PROTECTION:
      if (bubbleProtectionMSite === null) {
        bubbleProtectionMSite = require('../resources/bubble-protection.json')
      }
      if (bubbleProtectionMSite) {
        return bubbleProtectionMSite
      }
      break
    case MSITE_PAGES.TOURNEY_QUALIFIERS:
      if (tourneyQualifiersMsite === null) {
        tourneyQualifiersMsite = require('../resources/tourney-qualifiers.json')
      }
      if (tourneyQualifiersMsite) {
        return tourneyQualifiersMsite
      }
      break
    case MSITE_PAGES.BLIND_ROLLBACK:
      if (blindRollbackMSite === null) {
        blindRollbackMSite = require('../resources/blind-rollback-m-site.json')
      }
      if (blindRollbackMSite) {
        return blindRollbackMSite
      }
      break
    default:
      return {}
  }
  return {}
}
