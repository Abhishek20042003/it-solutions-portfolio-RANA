import emailjs from "emailjs-com";

// Accept a form element (not the event) and send it via EmailJS
export const sendEmail = async (formElement) => {
  try {
    await emailjs.sendForm(
      "service_ewebhfo", // EmailJS service ID
      "template_pgr10hd", // EmailJS template ID
      formElement, // form reference
      "5hIR8R5QLqSjb-mdj" // EmailJS public key
    );

    alert("Email sent successfully ✅");
  } catch (error) {
    console.error("EmailJS Error:", error);
    alert("Failed to send email ❌");
  }
};
