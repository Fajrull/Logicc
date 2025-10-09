function maskEmail(email) {
  const [username, domain] = email.split("@");

  let visiblePart = "";
  let maskedPart = "";

  if (username.includes(".")) {
    visiblePart = username.split(".")[0].substring(0, 4);
    maskedPart = "****";
  } else {
    visiblePart = username.charAt(0);
    maskedPart = "*".repeat(username.length - 1);
  }

  return `${visiblePart}${maskedPart}@${domain}`;
}

// Test case
const emails = ["ari@gmail.com", "arsi@gmail.com", "anton@gmail.com", "john.doe@gmail.com", "testing.email@gmail.com"];

emails.forEach((e) => console.log(maskEmail(e)));
