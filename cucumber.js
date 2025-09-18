module.exports = {
  default: `--require ./step-definitions/*.js \
            --format json:./reports/cucumber_report.json \
            features/**/*.feature`
};

