export function timeAgo(dateString: string): string {
  const now = new Date();
  const pastDate = new Date(dateString);
  const diffInSeconds = Math.floor((now.getTime() - pastDate.getTime()) / 1000);

  const intervals: { label: string; seconds: number }[] = [
    { label: "year", seconds: 31536000 }, // 365 days
    { label: "month", seconds: 2592000 }, // 30 days
    { label: "week", seconds: 604800 }, // 7 days
    { label: "day", seconds: 86400 }, // 24 hours
    { label: "hour", seconds: 3600 }, // 60 minutes
    { label: "minute", seconds: 60 },
    { label: "second", seconds: 1 },
  ];

  for (const interval of intervals) {
    const count = Math.floor(diffInSeconds / interval.seconds);
    if (count >= 1) {
      return `${count} ${interval.label}${count > 1 ? "s" : ""} ago`;
    }
  }

  return "just now";
}

export function sanitizeString(input: string | undefined): string {
  if (input) {
    const sanitizedString = input.replace(/[*#]/g, "");
    return sanitizedString;
  }
  return "";
}
