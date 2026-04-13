const User = require("../models/user");
const Application = require("../models/apply");

exports.apply = async (req, res) => {
  try {
    const { name, email, contact, skills, experience, portfolio } = req.body;

    // validation
    if (!name ||!email || !contact || !skills || !experience || !portfolio) {
      return res.status(400).json({
        success: false,
        message: "All fields are required",
      });
    }

    // check user exists
    const user = await User.findOne({ email });

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    // optional: prevent multiple applications
    const alreadyApplied = await Application.findOne({ user: user._id });

    if (alreadyApplied) {
      return res.status(400).json({
        success: false,
        message: "You have already applied",
      });
    }

    // create application
    const application = await Application.create({
      user: user._id,
      name,
      email,
      contact,
      skills,
      experience,
      portfolio,
    });

    res.status(200).json({
      success: true,
      message: "Application submitted successfully",
      data: application,
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Server error",
      error: error.message,
    });
  }
};