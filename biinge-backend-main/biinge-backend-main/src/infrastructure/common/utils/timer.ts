/**
 * @example
 * console.log(timeStringToSeconds('15d')); // 1296000 seconds (15 days)
 * @param timeString A string representing a time interval
 * @returns The number of seconds in the time interval
 */
export function timeStringToSeconds(timeString: string) {
  const matches = timeString.match(/(\d+)\s*([dhms])/g);
  if (!matches) {
    throw new Error('Invalid time string format');
  }

  let totalSeconds = 0;
  matches.forEach((match) => {
    const value = parseInt(match.match(/\d+/)[0]);
    const unit = match.match(/[dhms]/)[0];
    switch (unit) {
      case 'd':
        totalSeconds += value * 24 * 60 * 60; // Days to seconds
        break;
      case 'h':
        totalSeconds += value * 60 * 60; // Hours to seconds
        break;
      case 'm':
        totalSeconds += value * 60; // Minutes to seconds
        break;
      case 's':
        totalSeconds += value; // Seconds
        break;
      default:
        throw new Error('Invalid time unit');
    }
  });

  return totalSeconds;
}

/**
 * Determines if a YouTube video is a Short based on its duration.
 * @param duration A string representing the duration in ISO 8601 format (e.g., "PT53M").
 * @returns True if the video is a Short (60 seconds or less), false otherwise.
 */
export function isYouTubeShort(duration: string): boolean {
  const matches = duration.match(/PT(\d+)([HMS]?)/);
  if (!matches) {
    throw new Error('Invalid duration format');
  }

  const value = parseInt(matches[1]);
  const unit = matches[2];

  // Convert duration to seconds
  let totalSeconds = 0;
  if (unit === 'H') {
    totalSeconds = value * 3600; // Hours to seconds
  } else if (unit === 'M') {
    totalSeconds = value * 60; // Minutes to seconds
  } else if (unit === 'S') {
    totalSeconds = value; // Seconds
  }

  return totalSeconds <= 60; // Check if it's a Short
}

export function isYouTubeShortV2(duration: string): boolean {
  // Regular expression to match the ISO 8601 duration format
  const isoDurationRegex = /P(?:(\d+)D)?T(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?/;

  const matches = duration.match(isoDurationRegex);

  if (!matches) {
    return true
  }

  // Parse the captured values, defaulting to 0 if not present
  const days = parseInt(matches[1] || "0", 10);
  const hours = parseInt(matches[2] || "0", 10);
  const minutes = parseInt(matches[3] || "0", 10);
  const seconds = parseInt(matches[4] || "0", 10);

  // Calculate total duration in seconds
  const totalSeconds = days * 86400 + hours * 3600 + minutes * 60 + seconds;

  // A YouTube Short is any video under 60 seconds
  return totalSeconds < 60;
}


