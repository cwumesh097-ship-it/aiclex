// This is a placeholder for your email sending service.
// In a real application, you would integrate with a service like SendGrid, Resend, or Nodemailer.

type ApplicationReceivedPayload = {
  to: string;
  name: string;
};

type ApplicationApprovedPayload = {
  to: string;
  name: string;
  registrationLink: string;
};

/**
 * Sends an email to a new applicant confirming their submission.
 */
export async function sendApplicationReceivedEmail(payload: ApplicationReceivedPayload) {
  const { to, name } = payload;
  
  // In a real app, you'd use your email service here.
  // For now, we'll just log to the console.
  console.log("--- Sending Email ---");
  console.log("To:", to);
  console.log("Subject: Your Aiclex Partner Application has been received!");
  console.log(`Body: Hi ${name},\n\nThank you for applying to the Aiclex Partner Program. We have received your application and our team will review it shortly. We will get back to you with the next steps.\n\nBest regards,\nThe Aiclex Team`);
  console.log("---------------------");

  // This is where you would add your email sending logic, e.g.:
  // await resend.emails.send({
  //   from: 'onboarding@aiclex.in',
  //   to: to,
  //   subject: 'Your Aiclex Partner Application has been received!',
  //   react: <ApplicationReceivedEmail name={name} />,
  // });

  return { success: true };
}

/**
 * Sends a congratulations email to an applicant whose submission has been approved.
 */
export async function sendApplicationApprovedEmail(payload: ApplicationApprovedPayload) {
  const { to, name, registrationLink } = payload;

  // In a real app, you'd use your email service here.
  console.log("--- Sending Email ---");
  console.log("To:", to);
  console.log("Subject: Congratulations! You're an Aiclex Partner!");
  console.log(`Body: Hi ${name},\n\nCongratulations! We are thrilled to inform you that your application to the Aiclex Partner Program has been approved. Welcome to the team!\n\nPlease use the following link to set up your partner account:\n${registrationLink}\n\nBest regards,\nThe Aiclex Team`);
  console.log("---------------------");

  // e.g.:
  // await resend.emails.send({
  //   from: 'onboarding@aiclex.in',
  //   to: to,
  //   subject: 'Congratulations! You\'re an Aiclex Partner!',
  //   react: <ApplicationApprovedEmail name={name} registrationLink={registrationLink} />,
  // });

  return { success: true };
}
