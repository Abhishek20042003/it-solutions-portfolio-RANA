import emailjs from "emailjs-com";

// Accept a form element (not the event) and send it via EmailJS
export const sendEmail = async (formElement) => {
  try {
    await emailjs.sendForm(
      import.meta.env.VITE_EMAIL_SERVICE_ID, // EmailJS service ID
      import.meta.env.VITE_EMAIL_TEMPLATE_ID, // EmailJS template ID
      formElement, // form reference
      import.meta.env.VITE_EMAIL_PUBLIC_KEY // EmailJS public key
    );

    alert("Email sent successfully ✅");
  } catch (error) {
    console.error("EmailJS Error:", error);
    alert("Failed to send email ❌");
  }
};
