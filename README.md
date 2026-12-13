# COMP3123 Lab Exercise 8 - Lab Week 10

React data entry form matching the supplied Lab-w10.docx layout.

## Run

```sh
npm ci
npm start
```

Open http://localhost:3000. Enter an email, full name, address, optional second address line, city, province and postal code. Check the demonstration agreement checkbox and press Submit. The entered information appears below the form. Editing inputs leaves the previous submitted snapshot unchanged until Submit is pressed again. Data stays in memory; nothing is sent to a server.

## Verify

```sh
CI=true npm test -- --watchAll=false
npm run build
```

The component test verifies every output field and resubmission. Browser checks cover required fields, the optional second address, and the submitted output. The project uses Create React App as requested by the handout, with controlled React inputs and native form validation. No form library is required.

## Submission

`labweek10.zip` excludes node_modules, build output and Git history. Output and source screenshots are supplied separately. Screenshot form values are fictional demonstration data.
