import { useNavigate } from "react-router";
import { Button } from "./ui/button";
import { Calendar, Users, Clock, CheckCircle } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export function LoginScreen() {
  const navigate = useNavigate();

  const handleGoogleLogin = () => {
    // Mock Google login - in real app this would trigger OAuth
    localStorage.setItem('user', JSON.stringify({
      id: 'user-1',
      name: 'John Doe',
      email: 'john@example.com',
      picture: 'https://i.pravatar.cc/150?img=12'
    }));
    navigate('/dashboard');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 flex flex-col">
      {/* Hero Section */}
      <div className="flex-1 flex flex-col items-center justify-center px-6 text-white">
        <div className="inline-flex items-center justify-center w-20 h-20 bg-white rounded-3xl shadow-2xl mb-6">
          <Calendar className="w-10 h-10 text-indigo-600" />
        </div>
        
        <h1 className="text-4xl mb-3 text-center">MeetSync</h1>
        <p className="text-lg text-white/90 text-center mb-12 max-w-sm">
          Schedule meetings effortlessly. Find perfect times. Meet better.
        </p>

        {/* Features */}
        <div className="space-y-4 mb-8 max-w-sm">
          <div className="flex items-center gap-3 bg-white/10 backdrop-blur-sm rounded-2xl p-4">
            <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center">
              <Users className="w-5 h-5 text-white" />
            </div>
            <div className="flex-1">
              <p className="text-sm font-medium">Collaborate</p>
              <p className="text-xs text-white/80">Invite unlimited participants</p>
            </div>
          </div>

          <div className="flex items-center gap-3 bg-white/10 backdrop-blur-sm rounded-2xl p-4">
            <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center">
              <Clock className="w-5 h-5 text-white" />
            </div>
            <div className="flex-1">
              <p className="text-sm font-medium">Smart Scheduling</p>
              <p className="text-xs text-white/80">Auto-find common times</p>
            </div>
          </div>

          <div className="flex items-center gap-3 bg-white/10 backdrop-blur-sm rounded-2xl p-4">
            <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center">
              <CheckCircle className="w-5 h-5 text-white" />
            </div>
            <div className="flex-1">
              <p className="text-sm font-medium">Quick Confirm</p>
              <p className="text-xs text-white/80">One-tap meeting confirmation</p>
            </div>
          </div>
        </div>
      </div>

      {/* Login Section - 200px */}
      <div className="h-[200px] bg-white rounded-t-[2rem] px-6 flex flex-col justify-center shadow-[0_-8px_30px_rgba(0,0,0,0.12)]">
        <Button
          onClick={handleGoogleLogin}
          className="w-full h-14 text-base bg-white hover:bg-gray-50 text-gray-800 border-2 border-gray-300 shadow-md mb-2"
        >
          <svg className="w-5 h-5 mr-3" viewBox="0 0 24 24">
            <path
              fill="#4285F4"
              d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
            />
            <path
              fill="#34A853"
              d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
            />
            <path
              fill="#FBBC05"
              d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
            />
            <path
              fill="#EA4335"
              d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
            />
          </svg>
          Continue with Google
        </Button>
        <p className="text-xs text-gray-500 text-center px-4 leading-relaxed">
          Sign in to create meetings and manage your schedule
        </p>
      </div>
    </div>
  );
}