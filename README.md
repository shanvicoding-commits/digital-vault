# Digital Legacy Vault


A simple family record of what you own and owe, so your family knows where to look.

> Status: early demo. The website's front page works; the main features are still being built.

## The problem

After a death, families often don't know what accounts, policies, property or loans exist, or whom to contact.

## What works now

- Landing page with a dark cyber theme that adapts to phones
- Sample family sheet with made-up entries
- "How it works" and privacy sections
- Demo sign-in with a simulated mobile OTP: any 10-digit number and any 6-digit code work (no SMS, not a real login)
- Add, edit and delete assets and loans, saved in your browser without encryption

## Coming next

- [x] List of assets and liabilities: type, institution, where the original paper is, whom to call
- [x] Nominees: name, relationship and the items that concern them
- [x] Gap check: flags items with no nominee
- [x] Family sheet: a PDF the user gives to their family

## Run it

Download all the files into one folder, then open `index.html` in a web browser. There is nothing to install.

## Built with

HTML, CSS and JavaScript, with no libraries to install.

| File | What it holds |
| --- | --- |
| `index.html` | Page content |
| `style.css` | Colours and layout |
| `app.js` | Sign-in demo, item list, nominees and saving |
| `sheet.js` | Builds the family sheet |
| `sheet.css` | How the printed sheet looks |
| `PLAN.md` | What gets built next |

## Privacy

Use made-up data. Do not enter Aadhaar or PAN numbers, passwords or document scans.

## Note

A nominee is not always the legal owner of an asset. This project does not give legal advice.
