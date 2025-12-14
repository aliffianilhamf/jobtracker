import { Request, Response } from "express";
import jwt from "jsonwebtoken";
import User from "../models/User";
import bcrypt from "bcryptjs";

export async function register(req: Request, res: Response) {
  try {
    const { fullname, email, password } = req.body as {
      fullname: string;
      email: string;
      password: string;
    };

    // cek apakah ada yang kosong
    if (!fullname || !email || !password) {
      return res.status(400).json({ message: "All fields are required" });
    }

    // cek apakah user sudah ada
    const existingUser = await User.findOne({ email });
    // jika sudah ada, return error
    if (existingUser) {
      return res.status(409).json({ message: "User already exists" });
    }

    // jika belum, hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // simpan user baru ke database
    const newUser = await User.create({
      fullname,
      email,
      password: hashedPassword,
    });

    // kembalikan response dengan json web token (jwt)
    const token = jwt.sign(
      { userId: newUser._id, email: newUser.email },
      process.env.JWT_SECRET || "default_secret",
      { expiresIn: "7d" }
    );

    // simpan ke cookie
    res.cookie("jwt", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      maxAge: 7 * 24 * 60 * 1000, // 7 days
      sameSite: "strict",
    });

    // return response
    console.log("New user registered:", newUser.email);
    return res.status(201).json({
      token,
      user: {
        id: newUser._id,
        fullname: newUser.fullname,
        email: newUser.email,
      },
    });
  } catch (err) {
    console.error("Error in register controller:", err);
    res.status(500).json({ message: "Internal server error" });
  }
}

export async function login(req: Request, res: Response) {
  try {
    const { email, password } = req.body as {
      email: string;
      password: string;
    };

    // cek apakah ada yang kosong
    if (!email || !password) {
      return res.status(400).json({ message: "All fields are required" });
    }

    // cek apakah user ada
    const existingUser = await User.findOne({ email });
    if (!existingUser) {
      console.log("Login attempt with non-existing email:", email);
      return res.status(401).json({ message: "Invalid credentials" });
    }

    // cek password
    const isPasswordValid = await bcrypt.compare(
      password,
      existingUser.password
    );
    if (!isPasswordValid) {
      console.log("Invalid password attempt for user:", email);
      return res.status(401).json({ message: "Invalid credentials" });
    }

    // buat jwt
    const token = jwt.sign(
      {
        userId: existingUser._id,
        email: existingUser.email,
      },
      process.env.JWT_SECRET || "default_secret",
      { expiresIn: "7d" }
    );

    // return response
    return res.status(200).json({
      token,
      user: {
        id: existingUser._id,
        fullname: existingUser.fullname,
        email: existingUser.email,
      },
    });
  } catch (err) {
    console.error("Error in login:", err);
    res.status(500).json({ message: "Internal server error" });
  }
}

export async function logout(req: Request, res: Response) {
  try {
    res.clearCookie("jwt", {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
    });
    return res.status(200).json({ message: "Logged out successfully" });
  } catch (err) {
    console.error("Error in logout:", err);
    res.status(500).json({ message: "Internal server error" });
  }
}

export async function me(
  req: Request & { user?: { userId?: string } },
  res: Response
) {
  try {
    const userId = req.user?.userId;
    if (!userId) {
      return res.status(401).json({ message: "Unauthorized" });
    }
    const user = await User.findById(userId).select("-password");
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    return res.status(200).json({ user });
  } catch (err) {
    console.error("Error in me controller:", err);
    res.status(500).json({ message: "Internal server error" });
  }
}
