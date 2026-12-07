// Where the enquiry form on the home page sends its answers.
// Leave endpoint empty and the form opens an email draft to info@billionstudio.app instead.
//
// Google Form:  mode "google", endpoint = https://docs.google.com/forms/d/e/<FORM_ID>/formResponse
//               fields maps each answer to its entry.<number> in the Google Form.
// Web3Forms / Formspree: mode "json", endpoint = the service URL, extra = { access_key: "..." } for Web3Forms.
window.ENQ = {
  mode: "",
  endpoint: "",
  fields: { name: "", contact: "", type: "", message: "" },
  extra: {}
};
