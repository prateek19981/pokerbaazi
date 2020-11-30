import PersonalInformation from './personal-information'
import AddressProof from './address-proof'
import PanCard from './pan-card'
import Account from './account'
import SupportedDocuments from './support-docs'

export { PersonalInformation, AddressProof, PanCard, Account, SupportedDocuments }

export type PersonalInformationType = typeof PersonalInformation.Type;
export type AddressProofType = typeof AddressProof.Type;
export type PanCardType = typeof PanCard.Type;
export type AccountType = typeof Account.Type;
export type SupportedDocumentsType = typeof SupportedDocuments.Type;
