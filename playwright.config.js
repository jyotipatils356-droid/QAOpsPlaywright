// @ts-check


const config = {

  testDir: './tests',

  timeout: 40 * 1000,

  reporter: 'html',

  use: {
    browserName: 'chromium',
    headless: false,
    ignoreHTTPSErrors: true,
    trace: 'on',
    screenshot:'on',
  },

};

module.exports = config;
