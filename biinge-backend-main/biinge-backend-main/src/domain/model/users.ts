export class UserM {
  id: string;
  email: string;
  name: string;
  lastLogin: Date | null;

  constructor(data: Partial<UserM>) {
    Object.assign(this, data);
  }
}

export class TempAuthM {
  id: string;
  email: string;
  passcode: string;

  constructor(data: Partial<TempAuthM>) {
    Object.assign(this, data);
  }
}
