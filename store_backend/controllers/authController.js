import { signupNormal, login, changePassword } from "../services/userService.js";
import jwt from "jsonwebtoken";
export const postSignup = async (req, res) => {
  console.log(req.body);
  try {
    const user = await signupNormal(req.body);
    console.log(req.body);
    res.status(201).json({ success: true, data: user });
  } catch (e) {
    res.status(400).json({ success: false, message: e.message });
  }
};

export const postLogin = async (req, res) => {
  try {
    console.log(req.body);
    
    const { user, accessToken, refreshToken } = await login(req.body);
    console.log(user.role);
    
    res.cookie("refreshToken", refreshToken, {
      httpOnly: true,
      secure: false, 
      sameSite: "strict",
      maxAge: 7 * 24 * 60 * 60 * 1000 // 7 days
    });

    res.json({ success: true, accessToken, user });
  } catch (e) {
    res.status(401).json({ success: false, message: e.message });
  }
};

export const postChangePassword = async (req, res) => {
  try {
    await changePassword({ userId: req.user.id, ...req.body });
    res.json({ success: true });
  } catch (e) {
    res.status(400).json({ success: false, message: e.message });
  }
};

export const postRefresh = (req, res) => {
  const token = req.cookies.refreshToken;
  console.log(token);

  if (!token) return res.status(401).json({ success: false, message: "No refresh token" });

  jwt.verify(token, process.env.REFRESH_TOKEN_SECRET, (err, user) => {
    if (err) return res.status(403).json({ success: false, message: "Invalid refresh token" });

    const newAccessToken = jwt.sign(
      { id: user.id, role: user.role },
      process.env.ACCESS_TOKEN_SECRET,
      { expiresIn: "15m" }
    );

    res.json({ success: true, accessToken: newAccessToken, user });
  });
};

export const postLogout = (req, res) => {
  res.clearCookie("refreshToken");
  res.json({ success: true, message: "Logged out" });
};