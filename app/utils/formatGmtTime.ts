const months = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];

export const formattedDate = (timeGMT: string) => {
  const date = new Date(timeGMT);

  const year = date.getUTCFullYear();
  const month = months[date.getUTCMonth()];
  const monthNum = String(date.getUTCMonth() + 1).padStart(2, "0");
  const day = String(date.getUTCDate()).padStart(2, "0");
  const hours = String(date.getUTCHours()).padStart(2, "0");
  const minutes = String(date.getUTCMinutes()).padStart(2, "0");
  const seconds = String(date.getUTCSeconds()).padStart(2, "0");

  return { year, month, day, hours, minutes, seconds, monthNum };
};
