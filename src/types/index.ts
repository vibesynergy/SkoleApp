export interface School {
  id: string;
  name: string;
  url?: string;
}

export interface SchoolSearchResponse {
  sites: School[];
}

export type RootStackParamList = {
  SchoolSearch: undefined;
  Login: {
    school: School;
  };
};
