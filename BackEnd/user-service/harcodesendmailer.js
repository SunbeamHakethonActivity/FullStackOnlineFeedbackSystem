// // Import nodemailer package
// const nodemailer = require('nodemailer');

// // Define sendEmail function
// function sendEmail(email, subject, body, callback) {
//     // Create transporter using Gmail SMTP
//     const transport = nodemailer.createTransport({
//         service: "gmail",
//         //below three line not compulsion
//         // host: "smtp.gmail.com",
//         // port: 465,
//         // secure: true,
//         auth: {
//             user: "technicalupgradationhub@gmail.com",
//             pass: "tkteyokdrdgxwnaj" // Make sure this is an app password
//         }
//     });

//     // Send email using async function
//     (async () => {
//         try {
//             const result = await transport.sendMail({
//                 from: 'technicalupgradationhub@gmail.com',
//                 to: email,
//                 subject: subject,
//                 html: body
//             });
//             console.log("Email sent:", result);
//             callback(null, result); // Send result back to caller
//         } catch (error) {
//             console.error("Error sending email:", error);
//             callback(error); // Send error to callback
//         }
//     })();
// }

// // Call the function this is only test the functinality
// sendEmail('roshan07jaiswal@gmail.com', 'Test Subject', 'Test Body', (err, result) => {
//     if (err) {
//         console.log('Failed to send email:', err);
//     } else {
//         console.log('Email sent successfully:', result);
//     }
// });
