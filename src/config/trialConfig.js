// Trial duration in minutes (10 hours 55 minutes = 655 minutes)
const config = {
  TRIAL_DURATION_MINUTES: 655
};

// Fixed trial end time - June 28, 2025 at 9:00 PM Nepal time (UTC+5:45)
const FIXED_TRIAL_END_TIME = "2025-06-28T15:15:00.000Z";

// Function to clear trial expired state
const clearTrialExpiredState = () => {
  localStorage.removeItem('trialExpired');
};

// Function to get fixed trial end time
const getFixedTrialEndTime = () => {
  return FIXED_TRIAL_END_TIME;
};

// Function to get current trial duration
const getTrialDuration = () => {
  return config.TRIAL_DURATION_MINUTES;
};

// Function to get trial end time
const getTrialEndTime = () => {
  return FIXED_TRIAL_END_TIME;
};

// Function to update trial duration (if needed)
const setTrialDuration = (minutes) => {
  config.TRIAL_DURATION_MINUTES = minutes;
  localStorage.setItem('trialDuration', minutes.toString());
  clearTrialExpiredState();
  window.location.reload();
};

export { 
  config, 
  setTrialDuration, 
  getTrialDuration, 
  getTrialEndTime, 
  getFixedTrialEndTime,
  clearTrialExpiredState
}; 