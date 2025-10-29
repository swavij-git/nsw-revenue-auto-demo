module.exports = {
  default: {
    require: ['tests/step_definitions/**/*.js', 'support/**/*.js'],
    format: ['progress-bar', 'html:cucumber-report.html'],
    paths: ['tests/features/**/*.feature'],
    publishQuiet: true,
    parallel: 1,
    timeout: 60000
  }
};
