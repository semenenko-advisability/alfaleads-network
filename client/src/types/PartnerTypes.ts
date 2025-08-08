export type FetchingPartnerTypes = {
  id: number;
  name: string;
  partner_logo_icon: {
    url: string | null;
  } | null;
};

export type PartnerTypes = {
  id: number;
  name: string;
  logoUrl: string;
};
