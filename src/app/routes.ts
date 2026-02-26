import { createBrowserRouter } from "react-router";
import { LoginScreen } from "./components/LoginScreen";
import { DashboardScreen } from "./components/DashboardScreen";
import { CreateMeetingScreen } from "./components/CreateMeetingScreen";
import { MeetingDetailsScreen } from "./components/MeetingDetailsScreen";
import { ParticipantViewScreen } from "./components/ParticipantViewScreen";
import { VideoCallScreen } from "./components/VideoCallScreen";
import { EnhancedDashboard } from "./components/EnhancedDashboard";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: LoginScreen,
  },
  {
    path: "/dashboard",
    Component: DashboardScreen,
  },
  {
    path: "/calendar-view",
    Component: EnhancedDashboard,
  },
  {
    path: "/create-meeting",
    Component: CreateMeetingScreen,
  },
  {
    path: "/meeting/:id",
    Component: MeetingDetailsScreen,
  },
  {
    path: "/invite/:inviteId",
    Component: ParticipantViewScreen,
  },
  {
    path: "/video-call/:id",
    Component: VideoCallScreen,
  },
]);