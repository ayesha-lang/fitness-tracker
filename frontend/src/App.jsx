import { Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar.jsx';
import ProtectedRoute from './components/ProtectedRoute.jsx';
import Login from './pages/auth/Login.jsx';
import Register from './pages/auth/Register.jsx';
import Profile from './pages/auth/Profile.jsx';
import Settings from './pages/auth/Settings.jsx';
import Privacy from './pages/auth/Privacy.jsx';
import Support from './pages/auth/Support.jsx';
import Dashboard from './pages/dashboard/MainDashboard.jsx';
import Notifications from './pages/Notifications.jsx';
// Members 2-4: apne pages yahan import karein
import WorkoutList from './pages/workouts/WorkoutList.jsx';
import WorkoutForm from './pages/workouts/WorkoutForm.jsx';
import WorkoutDetail from './pages/workouts/WorkoutDetail.jsx';
import ExerciseLibrary from './pages/workouts/ExerciseLibrary.jsx';
import NutritionDashboard from './pages/nutrition/NutritionDashboard.jsx';
import FoodForm from './pages/nutrition/FoodForm.jsx';
import NutritionHistory from './pages/nutrition/NutritionHistory.jsx';
import ProgressList from './pages/progress/ProgressList.jsx';
import ProgressForm from './pages/progress/ProgressForm.jsx';
import Goals from './pages/progress/Goals.jsx';
import Reports from './pages/progress/Reports.jsx';

const guard = (el) => <ProtectedRoute>{el}</ProtectedRoute>;

export default function App() {
  return (
    <>
      <Navbar />
      <main className="container">
        <Routes>
          {/* Member 1 */}
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="/dashboard" element={guard(<Dashboard />)} />
          <Route path="/profile" element={guard(<Profile />)} />
          <Route path="/settings" element={guard(<Settings />)} />
          <Route path="/support" element={guard(<Support />)} />
          <Route path="/notifications" element={guard(<Notifications />)} />

          {/* Member 2 */}
          <Route path="/workouts" element={guard(<WorkoutList />)} />
          <Route path="/workouts/new" element={guard(<WorkoutForm />)} />
          <Route path="/workouts/:id" element={guard(<WorkoutDetail />)} />
          <Route path="/workouts/:id/edit" element={guard(<WorkoutForm />)} />
          <Route path="/exercises" element={guard(<ExerciseLibrary />)} />

          {/* Member 3 */}
          <Route path="/nutrition" element={guard(<NutritionDashboard />)} />
          <Route path="/nutrition/add" element={guard(<FoodForm />)} />
          <Route path="/nutrition/history" element={guard(<NutritionHistory />)} />

          {/* Member 4 */}
          <Route path="/progress" element={guard(<ProgressList />)} />
          <Route path="/progress/new" element={guard(<ProgressForm />)} />
          <Route path="/goals" element={guard(<Goals />)} />
          <Route path="/reports" element={guard(<Reports />)} />

          <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Routes>
      </main>
    </>
  );
}
