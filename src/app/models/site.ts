
export interface Contact {
  name: string;
  email: string;
}

export interface Site {
  id: number;
  name: string;
  treesPlanted: number;
  contact: Contact;
  species: string[];
}
