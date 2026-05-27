export interface LoginCredentials {
  username: string;
  password: string;
}

export const VALID_PASSWORD = 'secret_sauce';

export const USERS = {
  standard:          { username: 'standard_user',          password: VALID_PASSWORD },
  lockedOut:         { username: 'locked_out_user',         password: VALID_PASSWORD },
  problem:           { username: 'problem_user',            password: VALID_PASSWORD },
  performanceGlitch: { username: 'performance_glitch_user', password: VALID_PASSWORD },
  invalid:           { username: 'invalid_user',            password: VALID_PASSWORD },
  wrongPassword:     { username: 'standard_user',           password: 'wrong_password' },
};

export const ERROR_MESSAGES = {
  lockedOut:          'Sorry, this user has been locked out',
  invalidCredentials: 'Username and password do not match',
  usernameRequired:   'Username is required',
  passwordRequired:   'Password is required',
};