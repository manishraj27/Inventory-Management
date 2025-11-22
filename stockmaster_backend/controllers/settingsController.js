import EmailConfig from "../models/emailConfig.js";

// Get email SMTP configuration (admin)
export const getEmailConfig = async (req, res) => {
  try {
    const config = await EmailConfig.findOne();
    res.status(200).json({ success: true, config: config || null });
  } catch (error) {
    console.error("Get email config error:", error);
    res.status(500).json({ success: false, message: error.message || "Server error" });
  }
};

// Update or create email SMTP configuration (admin)
export const updateEmailConfig = async (req, res) => {
  try {
    const { smtpHost, smtpPort, smtpUser, smtpPass, fromEmail } = req.body;

    if (!smtpHost || !smtpPort || !smtpUser || !smtpPass || !fromEmail) {
      return res.status(400).json({ success: false, message: "Please provide complete email configuration" });
    }

    let config = await EmailConfig.findOne();
    if (!config) {
      config = await EmailConfig.create({ smtpHost, smtpPort, smtpUser, smtpPass, fromEmail });
    } else {
      config.smtpHost = smtpHost;
      config.smtpPort = smtpPort;
      config.smtpUser = smtpUser;
      config.smtpPass = smtpPass;
      config.fromEmail = fromEmail;
      await config.save();
    }

    res.status(200).json({ success: true, config });
  } catch (error) {
    console.error("Update email config error:", error);
    res.status(500).json({ success: false, message: error.message || "Server error" });
  }
};
