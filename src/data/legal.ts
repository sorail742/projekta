export interface LegalInfo {
  legalForm?: string;
  shareCapital?: string;
  registrationNumber?: string;
  officeAddress?: string;
  publicationDirector?: string;
  dataController?: string;
  privacyCorrespondenceAddress?: string;
}

// TODO: Add only legal details confirmed by PROJEKTA before displaying them publicly.
export const LEGAL_INFO: LegalInfo = {
  legalForm: "",
  shareCapital: "",
  registrationNumber: "",
  officeAddress: "",
  publicationDirector: "",
  dataController: "",
  privacyCorrespondenceAddress: "",
};
