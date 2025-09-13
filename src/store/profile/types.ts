interface ProfileRole {
  role: string;
  name: string;
}

interface ProfileStatus {
  code: number;
  name: string;
}

export interface Profile {
  id: number;
  phone: string;
  email: string;
  name: string;
  lastName: string;
  secondName: string;
  roles: ProfileRole[];
  status: ProfileStatus;
  isActive: boolean;
  updatedAt: string;
  createdAt: string;
}

export interface ProfileState {
  profile: Profile | null;
  loading: boolean;
  error: boolean;
}
