import React from "react";
import { useNavigate } from "react-router-dom";
import { Box, Typography, Button, Card, CardContent } from "@mui/material";

const Home: React.FC = () => {
  const navigate = useNavigate();

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "#f5f7fb",
        padding: 2,
      }}
    >
      <Box sx={{ width: "100%", maxWidth: 900 }}>
        {/* Title */}
        <Typography variant="h4" fontWeight="bold" align="center" gutterBottom>
          User Directory
        </Typography>

        {/* Subtitle */}
        <Typography align="center" color="text.secondary" mb={5}>
          Manage users efficiently. Add new users, view all users, and see detailed user profiles in one place.
        </Typography>

        {/* Cards Container */}
        <Box
          sx={{
            display: "flex",
            flexDirection: { xs: "column", md: "row" },
            gap: 3,
          }}
        >
          {/* Add User Card */}
          <Card sx={{ flex: 1, borderRadius: 3, boxShadow: 3 }}>
            <CardContent>
              <Typography variant="h6" fontWeight="bold" mb={1}>
                Add New User
              </Typography>

              <Typography color="text.secondary" mb={3}>
                Create a new user by filling out the user registration form.
              </Typography>

              <Button
                variant="contained"
                fullWidth
                onClick={() => navigate("/add-user")}
              >
                Add User
              </Button>
            </CardContent>
          </Card>

          {/* View Users Card */}
          <Card sx={{ flex: 1, borderRadius: 3, boxShadow: 3 }}>
            <CardContent>
              <Typography variant="h6" fontWeight="bold" mb={1}>
                View All Users
              </Typography>

              <Typography color="text.secondary" mb={3}>
                Browse users, search by name/email, and filter by role or status.
              </Typography>

              <Button
                variant="contained"
                fullWidth
                onClick={() => navigate("/users")}
              >
                See Users
              </Button>
            </CardContent>
          </Card>
        </Box>
      </Box>
    </Box>
  );
};

export default Home;

// // src/pages/Home.tsx
// import React from "react";
// import { useNavigate } from "react-router-dom";
// import Button from "../components/ui/Button";

// const Home: React.FC = () => {
//   const navigate = useNavigate();

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-blue-50 to-white flex items-center justify-center px-4">
      
//       <div className="w-full max-w-4xl bg-white shadow-xl rounded-2xl p-6 md:p-10">
        
//         {/* Title */}
//         <h1 className="text-2xl md:text-4xl font-bold text-center text-gray-800 mb-4">
//           User Directory
//         </h1>

//         {/* Subtitle */}
//         <p className="text-center text-gray-600 mb-8 text-sm md:text-lg">
//           Manage users efficiently. Add new users, view all users, and see detailed user profiles in one place.
//         </p>

//         {/* Cards Section */}
//         <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          
//           {/* Add User Card */}
//           <div className="bg-blue-50 rounded-xl p-6 shadow hover:shadow-lg transition">
//             <h2 className="text-lg font-semibold mb-2">Add New User</h2>
//             <p className="text-sm text-gray-600 mb-4">
//               Create a new user and store it in local storage.
//             </p>
//             <Button onClick={() => navigate("/add-user")}>
//               Add User
//             </Button>
//           </div>

//           {/* View Users Card */}
//           <div className="bg-green-50 rounded-xl p-6 shadow hover:shadow-lg transition">
//             <h2 className="text-lg font-semibold mb-2">View All Users</h2>
//             <p className="text-sm text-gray-600 mb-4">
//               Browse users, search by name/email, and filter by role or status.
//             </p>
//             <Button onClick={() => navigate("/users")}>
//               See Users
//             </Button>
//           </div>

//         </div>
//       </div>

//     </div>
//   );
// };

// export default Home;