export default async function handler(req, res) {
  if (req.method === "POST") {
    const { project, name, email, mobileNumber } = req.body;

    const formData = {
      project,
      name,
      email,
      mobileNumber,
      source: req.headers.referer || "",
      subsource: req.headers.host || "",
    };
// test comment for main branch vercel test
    try {
      // Send the form data to the webhook URL
      const response = await fetch(
        "https://connect.pabbly.com/workflow/sendwebhookdata/IjU3NmQwNTY1MDYzNDA0MzU1MjZkNTUzNSI_3D_pc",
        //"https://connect.pabbly.com/workflow/sendwebhookdata/IjU3NjUwNTZkMDYzNDA0MzA1MjZlNTUzYzUxMzQi_pc",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(formData),
        }
      );

      if (response.ok) {
        console.log("Form data sent successfully!");
        res.status(200).json({ success: true });
      } else {
        console.error("Failed to send form data.");
        res.status(500).json({ error: "Failed to send form data" });
      }
    } catch (error) {
      console.error("Failed to send form data.", error);
      res.status(500).json({ error: "Failed to send form data" });
    }
  } else {
    res.status(405).json({ error: "Method not allowed" });
  }
}
