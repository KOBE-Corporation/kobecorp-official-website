export type Partner = {
  id: string
  name: string
  /** URL directe du logo */
  logoUrl: string
}

/** Partenaires génériques — logos officiels */
export const partners: Partner[] = [
  {
    id: 'oracle',
    name: 'Oracle',
    logoUrl: 'https://cdn.simpleicons.org/oracle/F80000',
  },
  {
    id: 'microsoft',
    name: 'Microsoft',
    logoUrl: 'https://cdn.simpleicons.org/microsoft/05A6F0',
  },
  {
    id: 'giz',
    name: 'GIZ',
    logoUrl:
      'https://upload.wikimedia.org/wikipedia/commons/thumb/4/4b/Deutsche_Gesellschaft_f%C3%BCr_Internationale_Zusammenarbeit_Logo.svg/320px-Deutsche_Gesellschaft_f%C3%BCr_Internationale_Zusammenarbeit_Logo.svg.png',
  },
  {
    id: 'google',
    name: 'Google',
    logoUrl: 'https://cdn.simpleicons.org/google/4285F4',
  },
  {
    id: 'amazon',
    name: 'Amazon',
    logoUrl: 'https://cdn.simpleicons.org/amazon/FF9900',
  },
  {
    id: 'ibm',
    name: 'IBM',
    logoUrl: 'https://cdn.simpleicons.org/ibm/054ADA',
  },
  {
    id: 'sap',
    name: 'SAP',
    logoUrl: 'https://cdn.simpleicons.org/sap/0FAAFF',
  },
  {
    id: 'salesforce',
    name: 'Salesforce',
    logoUrl: 'https://cdn.simpleicons.org/salesforce/00A1E0',
  },
  {
    id: 'adobe',
    name: 'Adobe',
    logoUrl: 'https://cdn.simpleicons.org/adobe/FF0000',
  },
  {
    id: 'cisco',
    name: 'Cisco',
    logoUrl: 'https://cdn.simpleicons.org/cisco/1BA0D7',
  },
]
