// Where the enquiry form on the home page sends its answers.
// Google Form "Tell us what you want to build" (answers go to its linked Google Sheet).
// Leave endpoint empty and the form opens an email draft to info@billionstudio.app instead.
// The "What do you need?" options on the site must match the Google Form's options exactly.
window.ENQ = {
  mode: "google",
  endpoint: "https://docs.google.com/forms/d/e/1FAIpQLScCRu5VQGkCHcAKRqhD553pjrOir3CtkhmQ-Q16NvhosPXB5Q/formResponse",
  fields: {
    name: "entry.1572585262",
    contact: "entry.291918539",
    type: "entry.1036321965",
    message: "entry.805609961"
  }
};
