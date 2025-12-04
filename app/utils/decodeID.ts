export const decodeID = (encoded: string) => {
  try {
    const decoded = Buffer.from(encoded, "base64").toString("utf8");
    const id = decoded.split(":")[1];
    return id || null;
  } catch (error) {
    console.error("Invalid WPGraphQL ID:", error);
    return null;
  }
};
