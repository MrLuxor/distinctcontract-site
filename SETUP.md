# Waitlist setup

The website is a static site. Names, emails, and the other form fields are stored in a **private Google Sheet** that you own. Visitors only see a count, such as “12 people on the waitlist.”

Nothing in this repository can read the list. `config.js` holds the web app URL, which is public by design. The script behind that URL accepts new rows and returns counts. It does not return the rows.

Plan on about ten minutes, plus the time it takes the first notification email to arrive. You need a Google account. Use the account that should own the sheet. Mail is sent from that same account to info@distinctcontract.com.

## 1. Create the spreadsheet

1. Open [Google Sheets](https://sheets.google.com) and create a blank spreadsheet.
2. Name it `Distinct Contracting — Waitlist`.
3. You can leave the first tab as is. The script creates two tabs, `Renters` and `Employers`, the first time a form is submitted.
4. Leave the spreadsheet **private**. Do not turn on “Anyone with the link.” You, and anyone you invite from the Share button, are the only people who should open it.

That spreadsheet is the list. To read or export it: open the sheet, or use **File → Download → Comma Separated Values (.csv)**.

## 2. Add the script

1. In the spreadsheet, open **Extensions → Apps Script**.
2. Delete any code in `Code.gs`.
3. Paste the full contents of `waitlist/Code.gs` from this repository.
4. Click **Save** (or the disk icon).
5. Open **Project Settings** (gear) and set the time zone to **America/Detroit**.

Start from the spreadsheet. A script created at script.google.com by itself is not attached to the sheet, and this code will not know where to write.

## 3. Deploy the web app

1. Click **Deploy → New deployment**.
2. Click the gear next to “Select type” and choose **Web app**.
3. Description: `Waitlist`.
4. **Execute as:** Me.
5. **Who has access:** Anyone.
6. Click **Deploy**.
7. Google asks you to authorize the script. Allow access to the spreadsheet and to send email. Those are the permissions that write rows and notify info@distinctcontract.com.
8. Copy the **Web app URL**. It ends in `/exec`.

“Anyone” means anyone can submit the form and request the count. It does not share the spreadsheet.

## 4. Connect the website

1. Open `config.js` in this repository.
2. Set `endpoint` to the web app URL, including the quotes:

```javascript
window.DC_CONFIG = {
  endpoint: "https://script.google.com/macros/s/XXXX/exec"
};
```

3. Commit and push that change so GitHub Pages publishes it. Until `endpoint` is filled in, the form opens the visitor’s email app instead of saving a row, and the page does not show a number.

## 5. Confirm it works

1. Open the published projects page and submit the priority-list form with your own name.
2. In the spreadsheet, open the **Renters** tab. Your row should be there. The page should show **1 person on the waitlist** and should not show your name.
3. Check info@distinctcontract.com for a message from the Google account that owns the script. The first one can take a few minutes and may land in spam.
4. Submit the employer form on the contact page. That row goes to the **Employers** tab and does not increase the renter count.
5. Delete the test rows when you are done. The public count is the number of **different email addresses** on each project, so a repeated test with the same email still counts as one person.

There is no separate confirmation link to click. Authorizing the script in step 3 is the one-time Google step. The test submission is how you know mail and the sheet are both working.

## After you change the script

1. **Deploy → Manage deployments**.
2. Click the pencil on the existing web app.
3. **Version → New version**.
4. Click **Deploy**.

Keep the same deployment so the URL in `config.js` does not change. A brand-new deployment creates a new URL, and the site will keep posting to the old one until you update `config.js`.

## What stays private

- The spreadsheet is private to the Google account and anyone you explicitly share it with.
- The public pages request `action=counts`. The script answers with numbers only.
- A signup request writes one row, emails info@distinctcontract.com, and answers with numbers only.
- The hidden honeypot field is ignored. A submission that fills it is not stored.
- Cells that start with `=` are stored as text so a submission cannot run as a formula.

## Adding another community later

Add the community in `data/projects.js` and copy a project article in `projects.html`. Use a new id such as `second-community`. Signups store that id, and the page shows a separate count. You do not need to edit the script or redeploy.

Employer inquiries are stored on their own tab. They are not part of the public “people on the waitlist” count.
