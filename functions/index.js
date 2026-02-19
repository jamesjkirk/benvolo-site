const functions = require('firebase-functions');
const admin = require('firebase-admin');
const { google } = require('googleapis');
const cors = require('cors')({ origin: true });

admin.initializeApp();

// Spreadsheet ID
const SPREADSHEET_ID = '1-K4a4KexdgLrIs21vKv7AXKddm6o-iK14-qfWwojzfw'; 

const SCOPES = ['https://www.googleapis.com/auth/spreadsheets'];

async function getSheetsClient() {
  const auth = new google.auth.GoogleAuth({
    keyFile: 'service-account.json',
    scopes: SCOPES,
  });
  const client = await auth.getClient();
  return google.sheets({ version: 'v4', auth: client });
}

exports.addWaitlist = functions.https.onRequest((req, res) => {
  return cors(req, res, async () => {
    if (req.method !== 'POST') {
      return res.status(405).send('Method Not Allowed');
    }

    try {
      const data = req.body;
      const sheets = await getSheetsClient();
      const timestamp = new Date().toISOString();

      if (data.type === 'initial') {
        // Range A:F
        // A: id, B: email, C: signed_up_at, D: referral_source, E: utm_medium, F: utm_campaign
        await sheets.spreadsheets.values.append({
          spreadsheetId: SPREADSHEET_ID,
          range: 'Sheet1!A:F',
          valueInputOption: 'USER_ENTERED',
          requestBody: {
            values: [[
              Date.now().toString(), 
              data.email,
              timestamp,
              data.referral_source || 'direct',
              data.utm_medium || 'none',
              data.utm_campaign || 'none'
            ]]
          },
        });
      } else if (data.type === 'enrichment') {
        const response = await sheets.spreadsheets.values.get({
          spreadsheetId: SPREADSHEET_ID,
          range: 'Sheet1!B:B',
        });

        const rows = response.data.values || [];
        const rowIndex = rows.findIndex(row => row[0] === data.email);

        // Map data to columns G through R (12 items)
        // G(0): first_name
        // H(1): last_name
        // I(2): job_title
        // J(3): linkedin_url
        // K(4): org_name
        // L(5): org_type
        // M(6): org_size
        // N(7): org_website
        // O(8): biggest_challenge
        // P(9): grants_per_year
        // Q(10): current_tools
        // R(11): enriched_at
        const enrichedValues = [
          data.first_name || '',
          data.last_name || '',
          data.job_title || '',
          data.linkedin_url || '',
          data.org_name || '',
          data.org_type || '',
          data.org_size || '',
          data.org_website || '',
          data.biggest_challenge || '',
          data.grants_per_year || '',
          data.current_tools || '',
          timestamp
        ];

        if (rowIndex !== -1) {
          const actualRowNumber = rowIndex + 1;
          await sheets.spreadsheets.values.update({
            spreadsheetId: SPREADSHEET_ID,
            range: `Sheet1!G${actualRowNumber}:R${actualRowNumber}`,
            valueInputOption: 'USER_ENTERED',
            requestBody: {
              values: [enrichedValues]
            },
          });
        } else {
          // If the initial record wasn't found (rare race condition), append a full row A:R
          await sheets.spreadsheets.values.append({
            spreadsheetId: SPREADSHEET_ID,
            range: 'Sheet1!A:R',
            valueInputOption: 'USER_ENTERED',
            requestBody: {
              values: [[
                Date.now().toString(),
                data.email,
                timestamp,
                data.referral_source || 'direct',
                data.utm_medium || 'none',
                data.utm_campaign || 'none',
                ...enrichedValues
              ]]
            },
          });
        }
      }

      return res.status(200).json({ success: true });
    } catch (error) {
      console.error('Waitlist Function Error:', error);
      return res.status(500).json({ error: error.message });
    }
  });
});