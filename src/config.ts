export const ENV = import.meta.env;

export const isDev: boolean = ENV.DEV;
export const isProd: boolean = ENV.PROD;

export const PROJECT_NAME = 'EA Frontend Starter';
export const AUTH_TIMEOUT = 1000;

const config = {
  host: ENV.BACKEND_HOST ?? '',
  mode: ENV.MODE,
};

export default config;
