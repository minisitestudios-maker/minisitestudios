import { google } from "googleapis";

// Required environment variables (must be set in Vercel → Settings → Environment Variables):
//   GOOGLE_SHEET_ID              — the spreadsheet ID from the URL
//   GOOGLE_SERVICE_ACCOUNT_EMAIL — service account email (e.g. xxx@yyy.iam.gserviceaccount.com)
//   GOOGLE_PRIVATE_KEY           — full PEM key; Vercel stores \n literals, we unescape them below

function requireEnv(name: string): string {
  const value = process.env[name];
  if (!value) {
    throw new Error(`Missing required environment variable: ${name}`);
  }
  return value;
}

function getAuth() {
  const privateKey = requireEnv("GOOGLE_PRIVATE_KEY").replace(/\\n/g, "\n");

  return new google.auth.JWT({
    email: requireEnv("GOOGLE_SERVICE_ACCOUNT_EMAIL"),
    key: privateKey,
    scopes: ["https://www.googleapis.com/auth/spreadsheets"],
  });
}

export async function appendToSheet(
  tabName: string,
  values: (string | number | null)[]
): Promise<void> {
  const auth = getAuth();
  const sheets = google.sheets({ version: "v4", auth });

  await sheets.spreadsheets.values.append({
    spreadsheetId: requireEnv("GOOGLE_SHEET_ID"),
    range: `'${tabName}'!A1`,
    valueInputOption: "USER_ENTERED",
    requestBody: {
      values: [values],
    },
  });
}
