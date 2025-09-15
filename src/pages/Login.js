// import React, { useState } from "react";
// import { Box, Typography, TextField, Button, Paper, Link } from "@mui/material";
// import { useNavigate } from "react-router-dom";

// function Login({ setUser }) {
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [error, setError] = useState("");
//   const navigate = useNavigate();

//   // Admin credentials
//   const ADMIN_EMAIL = "admin@gmail.com";
//   const ADMIN_PASSWORD = "admin123@";

//   const handleLogin = (e) => {
//     e.preventDefault();

//     // Basic validation
//     if (!email || !password) {
//       setError("All fields are required");
//       return;
//     }

//     if (!/\S+@\S+\.\S+/.test(email)) {
//       setError("Invalid email format");
//       return;
//     }

//     setError("");

//     // Admin login
//     if (email === ADMIN_EMAIL) {
//       if (password === ADMIN_PASSWORD) {
//         const adminUser = { name: "Admin", email, role: "admin" };
//         localStorage.setItem("user", JSON.stringify(adminUser));
//         setUser(adminUser);
//         navigate("/admin");
//       } else {
//         setError("Incorrect admin password");
//       }
//       return;
//     }

//     // Normal user login (any email, any password)
//     const normalUser = { name: email.split("@")[0], email, role: "user" };
//     localStorage.setItem("user", JSON.stringify(normalUser));
//     setUser(normalUser);
//     navigate("/shop");
//   };

//   return (
//     <Box
//       sx={{
//         minHeight: "100vh",
//         display: "flex",
//         justifyContent: "center",
//         alignItems: "center",
//         backgroundImage: `url('https://images.unsplash.com/photo-1592194996308-7b43878e84a6?auto=format&fit=crop&w=1600&q=80')`,
//         backgroundSize: "cover",
//         backgroundPosition: "center",
//         backgroundRepeat: "no-repeat",
//         position: "relative",
//       }}
//     >
//       <Box
//         sx={{
//           position: "absolute",
//           top: 0,
//           left: 0,
//           width: "100%",
//           height: "100%",
//           bgcolor: "rgba(0,0,0,0.6)",
//           zIndex: 1,
//         }}
//       />

//       <Box sx={{ position: "relative", zIndex: 2, width: 400 }}>
//         <Paper
//           elevation={6}
//           sx={{
//             p: 4,
//             borderRadius: 3,
//             backgroundColor: "rgba(255,255,255,0.9)",
//             textAlign: "center",
//           }}
//         >
//           <Box sx={{ mb: 3 }}>
//             <img
//               src="https://upload.wikimedia.org/wikipedia/commons/thumb/1/1b/Paw_icon.svg/1200px-Paw_icon.svg.png"
//               alt="Pet Shop Logo"
//               style={{ width: 100, height: 100 }}
//             />
//           </Box>

//           <Typography variant="h5" gutterBottom>
//             Login
//           </Typography>

//           <Box component="form" onSubmit={handleLogin}>
//             <TextField
//               fullWidth
//               label="Email"
//               margin="normal"
//               value={email}
//               onChange={(e) => setEmail(e.target.value)}
//             />
//             <TextField
//               fullWidth
//               type="password"
//               label="Password"
//               margin="normal"
//               value={password}
//               onChange={(e) => setPassword(e.target.value)}
//             />
//             {error && (
//               <Typography color="error" variant="body2">
//                 {error}
//               </Typography>
//             )}
//             <Button
//               type="submit"
//               variant="contained"
//               fullWidth
//               sx={{ mt: 2, py: 1.5, fontWeight: "bold" }}
//             >
//               Login
//             </Button>
//           </Box>

//           {/* Sign Up Link */}
//           <Typography variant="body2" sx={{ mt: 2 }}>
//             Don't have an account?{" "}
//             <Link
//               component="button"
//               variant="body2"
//               onClick={() => navigate("/signup")}
//             >
//               Sign Up
//             </Link>
//           </Typography>
//         </Paper>
//       </Box>
//     </Box>
//   );
// }

// export default Login;

import React, { useState } from "react";
import { Box, Typography, TextField, Button, Paper } from "@mui/material";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function Login({ setUser }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  // Hardcoded admin credentials
  const ADMIN_EMAIL = "admin@petshop.com";
  const ADMIN_PASSWORD = "admin123";

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");

    if (!email || !password) {
      setError("All fields are required");
      return;
    }

    // ✅ Admin login check first
    if (email === ADMIN_EMAIL) {
      if (password === ADMIN_PASSWORD) {
        const adminUser = { username: "Admin", email, role: "admin" };
        localStorage.setItem("user", JSON.stringify(adminUser));
        setUser(adminUser);
        navigate("/admin");
        return;
      } else {
        setError("Incorrect admin password");
        return;
      }
    }

    // ✅ Normal user login via backend API
    try {
      const res = await axios.post("http://localhost:5000/api/login", {
        email,
        password,
      });

      localStorage.setItem("user", JSON.stringify(res.data.user));
      localStorage.setItem("token", res.data.token);

      setUser(res.data.user);

      // Redirect based on role (if you also manage roles in backend)
      if (res.data.user.role === "admin") navigate("/admin");
      else navigate("/shop");
    } catch (err) {
      setError(err.response?.data?.message || "Server error");
    }
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        backgroundImage: `url('https://images.unsplash.com/photo-1592194996308-7b43878e84a6?auto=format&fit=crop&w=1600&q=80')`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        position: "relative",
      }}
    >
      <Box sx={{ position: "relative", zIndex: 2, width: 400 }}>
        <Paper
          sx={{
            p: 4,
            borderRadius: 3,
            textAlign: "center",
            backgroundColor: "rgba(255,255,255,0.9)",
          }}
        >
          <Typography variant="h5" gutterBottom>
            Login
          </Typography>

          <Box component="form" onSubmit={handleLogin}>
            <TextField
              fullWidth
              label="Email"
              margin="normal"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <TextField
              fullWidth
              type="password"
              label="Password"
              margin="normal"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />

            {error && <Typography color="error">{error}</Typography>}

            <Button
              type="submit"
              variant="contained"
              fullWidth
              sx={{ mt: 2 }}
            >
              Login
            </Button>
          </Box>
        </Paper>
      </Box>
    </Box>
  );
}

export default Login;
