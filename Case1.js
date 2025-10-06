function maskEmail(email) {
  const [name, domain] = email.split("@");
  const dotIndex = name.lastIndexOf(".");

  if (dotIndex !== -1) {
    const visiblePart = name.slice(0, dotIndex);
    return `${visiblePart}****@${domain}`;
  } else {
    const visiblePart = name.charAt(0);
    return `${visiblePart}***@${domain}`;
  }
}

// Test case
const emails = ["ari@gmail.com", "arsi@gmail.com", "anton@gmail.com", "john.doe@gmail.com", "testing.email@gmail.com"];

emails.forEach((e) => console.log(maskEmail(e)));
