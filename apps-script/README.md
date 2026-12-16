# Apps Script for estimates and subcontractor applications

`Code.gs` here is the existing waitlist script plus support for:

- `kind=estimate`: logs to an `Estimates` tab, saves optional photos to Drive, emails info@distinctcontract.com.
- `kind=subcontractor`: logs to a `Subcontractors` tab, saves uploaded documents to a private Drive folder
  (`Distinct Contracting - Subcontractor documents`, or the folder in Script Property `SUB_FOLDER_ID`), emails info@distinctcontract.com.
- `GET ?kind=status`: answers `{"ok":true,"estimates":true,"subcontractors":true}`. The site uses this to know the
  new forms are live. Until then the forms tell visitors to email instead of pretending to send.

Waitlist counts and signups are unchanged. The public count is still unique email addresses per project id.

## Deploy (must be done by the Google account that owns the waitlist script)

1. Open the waitlist spreadsheet, Extensions > Apps Script.
2. Replace the contents of `Code.gs` with `apps-script/Code.gs` from this repo. Save.
3. Deploy > Manage deployments > edit the existing web app > Version: New version > Deploy.
   Keep the same deployment so the URL in `config.js` stays the same.
4. Approve the new permissions (Drive) when asked.
5. Check: open `<endpoint>?kind=status`. It should return the JSON above.
