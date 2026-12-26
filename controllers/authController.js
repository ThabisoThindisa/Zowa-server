const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { pool } = require("../config/db");

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const passwordByteLimit = 72;

const initializeAuthTable = async () => {
  
  await pool.query(`
    CREATE TABLE IF NOT EXISTS users (
        user_id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
        u_first_name VARCHAR(100) NOT NULL,
        u_last_name VARCHAR(100) NOT NULL,
        u_email VARCHAR(254) NOT NULL,
        u_phone VARCHAR(20),
        u_password_hash VARCHAR(255) NOT NULL,
        u_role ENUM('admin', 'client', 'employee') NOT NULL DEFAULT 'client',
        u_account_status ENUM('active', 'inactive', 'suspended') NOT NULL DEFAULT 'active',
        u_created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
        u_updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,

        PRIMARY KEY (user_id),
        UNIQUE KEY unique_users_email (u_email)

    ) ENGINE=InnoDB
`);
};

const createToken = (user) => jwt.sign(
  { name: user.name, email: user.email },
  process.env.JWT_SECRET,
  { subject: String(user.id), expiresIn: "12h", issuer: "zowa-api" }
);

const register = async (req, res) => {
  const firstName = typeof req.body.firstName === "string" ? req.body.firstName.trim() : "";
  const lastName = typeof req.body.lastName === "string" ? req.body.lastName.trim() : "";
  const email = typeof req.body.email === "string" ? req.body.email.trim().toLowerCase() : "";
  const phone = typeof req.body.phone === "string" ? req.body.phone.trim() : "";
  const password = typeof req.body.password === "string" ? req.body.password : "";

  if (
    !firstName ||
    firstName.length > 100 ||
    !lastName ||
    lastName.length > 100 ||
    !emailPattern.test(email) ||
    email.length > 254 ||
    phone.length > 20
  ) {
    return res.status(400).json({ message: "Enter valid names, email, and phone details." });
  }
  if (Buffer.byteLength(password, "utf8") < 8 || Buffer.byteLength(password, "utf8") > passwordByteLimit) {
    return res.status(400).json({ message: "Password must be at least 8 characters and no more than 72 bytes." });
  }

  try {
    const passwordHash = await bcrypt.hash(password, 12);

    const [result] = await pool.query(
      "INSERT INTO users (u_first_name, u_last_name, u_email, u_phone, u_password_hash) VALUES (?, ?, ?, ?, ?)",
      [firstName, lastName, email, phone || null, passwordHash]
    );
    const user = {
      id: result.insertId,
      name: firstName + " " + lastName,
      firstName,
      lastName,
      email,
      role: "client",
      phone: phone || null
    };

    return res.status(201).json({
      token: createToken(user),
      user
    });
  } catch (error) {
    if (error.code === "ER_DUP_ENTRY") {
      return res.status(409).json({ message: "An account with this email already exists." });
    }
    console.error("Registration failed:", error);
    return res.status(500).json({ message: "Unable to create your account right now." });
  }
};

const login = async (req, res) => {
  const email = typeof req.body.email === "string" ? req.body.email.trim().toLowerCase() : "";
  const password = typeof req.body.password === "string" ? req.body.password : "";

  if (!emailPattern.test(email) || !password || Buffer.byteLength(password, "utf8") > passwordByteLimit) {
    return res.status(400).json({ message: "Enter a valid email address and password." });
  }

  try {
    const [users] = await pool.query(
      "SELECT user_id AS id, CONCAT_WS(' ', u_first_name, u_last_name) AS name, u_email AS email, u_password_hash AS password_hash, u_role AS role FROM users WHERE u_email = ? LIMIT 1",
      [email]
    );
    const user = users[0];
    if (!user || !(await bcrypt.compare(password, user.password_hash))) {
      return res.status(401).json({ message: "Email or password is incorrect." });
    }

    return res.status(200).json({
      token: createToken(user),
      user: { id: user.id, name: user.name, email: user.email, role: user.role }
    });
  } catch (error) {
    console.error("Login failed:", error);
    return res.status(500).json({ message: "Unable to sign in right now." });
  }
};


const GetIndividualUser = async (req, res) => {
  const { userId } = req.params;

  if (req.auth.userId !== userId) {
    return res.status(403).json({
      success: false,
      message: "You can only view your own profile."
    });
  }

  try {
    const [rows] = await pool.query(
      "SELECT user_id, u_first_name, u_last_name, u_email, u_phone,"+
      " u_role, u_account_status, u_created_at, u_updated_at"+
      " FROM users WHERE user_id = ?",
      [userId]
    );

    if (rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: "User not found"
      });
    }

    return res.status(200).json({
      success: true,
      data: rows[0]
    });
  } catch (error) {
    console.error("Profile retrieval failed:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to retrieve user"
    });
  }
};

module.exports = { initializeAuthTable, login, register, GetIndividualUser };
