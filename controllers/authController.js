const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const UserModel = require("../models/userModel");
require("dotenv").config();

const AuthController = {
  async register(req, res) {
    try {
      const { username, email, password } = req.body;

      // Validar que lleguen los campos
      if (!username || !email || !password) {
        return res
          .status(400)
          .json({ message: "Todos los campos son obligatorios" });
      }

      // Verificar que el email no exista
      const existingEmail = await UserModel.findByEmail(email);
      if (existingEmail) {
        return res.status(409).json({ message: "El email ya está registrado" });
      }

      // Verificar que el username no exista
      const existingUsername = await UserModel.findByUsername(username);
      if (existingUsername) {
        return res
          .status(409)
          .json({ message: "El nombre de usuario ya está en uso" });
      }

      // Encriptar contraseña
      const passwordHash = await bcrypt.hash(password, 10);

      // Crear usuario
      const newId = await UserModel.create(username, email, passwordHash);

      // Generar token
      const token = jwt.sign({ id: newId, username }, process.env.JWT_SECRET, {
        expiresIn: process.env.JWT_EXPIRES_IN,
      });

      return res.status(201).json({
        message: "Usuario registrado correctamente",
        token,
        user: { id: newId, username, email },
      });
    } catch (error) {
      console.error("Error en register:", error.message);
      return res.status(500).json({ message: "Error interno del servidor" });
    }
  },

  async login(req, res) {
    try {
      const { email, password } = req.body;

      if (!email || !password) {
        return res
          .status(400)
          .json({ message: "Email y contraseña son obligatorios" });
      }

      // Buscar usuario
      const user = await UserModel.findByEmail(email);
      if (!user) {
        return res.status(401).json({ message: "Credenciales incorrectas" });
      }

      // Verificar contraseña
      const passwordMatch = await bcrypt.compare(password, user.password_hash);
      if (!passwordMatch) {
        return res.status(401).json({ message: "Credenciales incorrectas" });
      }

      // Generar token
      const token = jwt.sign(
        { id: user.id, username: user.username },
        process.env.JWT_SECRET,
        { expiresIn: process.env.JWT_EXPIRES_IN },
      );

      return res.status(200).json({
        message: "Login exitoso",
        token,
        user: { id: user.id, username: user.username, email: user.email },
      });
    } catch (error) {
      console.error("Error en login:", error.message);
      return res.status(500).json({ message: "Error interno del servidor" });
    }
  },
};

module.exports = AuthController;
