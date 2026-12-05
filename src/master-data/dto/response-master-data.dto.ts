export class ResponseMasterDataDto {
  id: number;
  prefixName: string;
  firstName: string;
  lastName: string;
}

export class ResponseGradeLevelDto {
  id: number;
  code: string;
  name: string;
  fullName: string;
}

export class ResponseGenderDto {
  id: number;
  name: string;
}

export class ResponsePrefixDto {
  id: number;
  name: string;
  genderId: number;
}
