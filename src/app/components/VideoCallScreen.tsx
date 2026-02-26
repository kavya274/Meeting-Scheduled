import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { 
  Video, 
  VideoOff, 
  Mic, 
  MicOff, 
  PhoneOff, 
  Users, 
  MessageSquare,
  Share2,
  MoreVertical,
  Monitor
} from "lucide-react";
import { toast } from "sonner";

interface Participant {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  isMuted: boolean;
  isVideoOff: boolean;
}

export function VideoCallScreen() {
  const navigate = useNavigate();
  const { id } = useParams();
  const [user, setUser] = useState<any>(null);
  const [isMuted, setIsMuted] = useState(false);
  const [isVideoOff, setIsVideoOff] = useState(false);
  const [showParticipants, setShowParticipants] = useState(false);
  const [participants, setParticipants] = useState<Participant[]>([]);
  const [duration, setDuration] = useState(0);

  useEffect(() => {
    const userData = localStorage.getItem('user');
    if (userData) {
      setUser(JSON.parse(userData));
    }

    // Mock participants
    const mockParticipants: Participant[] = [
      {
        id: 'user-1',
        name: 'John Doe',
        email: 'john@example.com',
        avatar: 'https://i.pravatar.cc/150?img=12',
        isMuted: false,
        isVideoOff: false,
      },
      {
        id: 'user-2',
        name: 'Alice Smith',
        email: 'alice@example.com',
        avatar: 'https://i.pravatar.cc/150?img=1',
        isMuted: false,
        isVideoOff: false,
      },
      {
        id: 'user-3',
        name: 'Bob Johnson',
        email: 'bob@example.com',
        avatar: 'https://i.pravatar.cc/150?img=3',
        isMuted: true,
        isVideoOff: false,
      },
    ];
    setParticipants(mockParticipants);

    // Timer
    const interval = setInterval(() => {
      setDuration(prev => prev + 1);
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const formatDuration = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleEndCall = () => {
    toast.success("Call ended");
    navigate('/dashboard');
  };

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    toast.success("Meeting link copied!");
  };

  return (
    <div className="min-h-screen bg-gray-900 flex flex-col">
      {/* Header */}
      <div className="bg-gray-800/50 backdrop-blur-sm px-4 py-3 flex items-center justify-between">
        <div>
          <h1 className="text-white font-medium">Project Kickoff Discussion</h1>
          <p className="text-xs text-gray-400">{formatDuration(duration)}</p>
        </div>
        <Button 
          variant="ghost" 
          size="icon"
          className="text-white hover:bg-gray-700"
          onClick={() => setShowParticipants(!showParticipants)}
        >
          <Users className="w-5 h-5" />
        </Button>
      </div>

      {/* Video Grid */}
      <div className="flex-1 p-4">
        <div className="grid grid-cols-1 gap-3 h-full">
          {/* Main Video - You */}
          <div className="relative bg-gray-800 rounded-2xl overflow-hidden aspect-video">
            {isVideoOff ? (
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <Avatar className="w-24 h-24 mb-3">
                  <AvatarImage src={user?.picture} alt={user?.name} />
                  <AvatarFallback className="text-2xl">{user?.name?.charAt(0)}</AvatarFallback>
                </Avatar>
                <p className="text-white font-medium">{user?.name} (You)</p>
              </div>
            ) : (
              <div className="absolute inset-0 bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
                <p className="text-white text-lg">Your Camera Feed</p>
              </div>
            )}
            <div className="absolute bottom-3 left-3 bg-gray-900/80 backdrop-blur-sm px-3 py-1.5 rounded-lg">
              <p className="text-white text-sm font-medium">{user?.name} (You)</p>
            </div>
            {isMuted && (
              <div className="absolute top-3 right-3 bg-red-500 rounded-full p-2">
                <MicOff className="w-4 h-4 text-white" />
              </div>
            )}
          </div>

          {/* Other Participants */}
          <div className="grid grid-cols-2 gap-2">
            {participants.slice(1, 3).map((participant) => (
              <div key={participant.id} className="relative bg-gray-800 rounded-xl overflow-hidden aspect-video">
                {participant.isVideoOff ? (
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <Avatar className="w-12 h-12 mb-2">
                      <AvatarImage src={participant.avatar} alt={participant.name} />
                      <AvatarFallback>{participant.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                  </div>
                ) : (
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-500 to-cyan-600 flex items-center justify-center">
                    <Avatar className="w-12 h-12">
                      <AvatarImage src={participant.avatar} alt={participant.name} />
                      <AvatarFallback>{participant.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                  </div>
                )}
                <div className="absolute bottom-2 left-2 bg-gray-900/80 backdrop-blur-sm px-2 py-1 rounded">
                  <p className="text-white text-xs font-medium">{participant.name.split(' ')[0]}</p>
                </div>
                {participant.isMuted && (
                  <div className="absolute top-2 right-2 bg-red-500 rounded-full p-1">
                    <MicOff className="w-3 h-3 text-white" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Participants Sidebar */}
      {showParticipants && (
        <div className="absolute right-4 top-20 w-64 bg-gray-800 rounded-2xl shadow-2xl p-4 max-h-96 overflow-y-auto">
          <h3 className="text-white font-medium mb-3">Participants ({participants.length})</h3>
          <div className="space-y-2">
            {participants.map((participant) => (
              <div key={participant.id} className="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-700">
                <Avatar className="w-8 h-8">
                  <AvatarImage src={participant.avatar} alt={participant.name} />
                  <AvatarFallback>{participant.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <p className="text-white text-sm">{participant.name}</p>
                </div>
                {participant.isMuted && <MicOff className="w-3 h-3 text-red-400" />}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Controls */}
      <div className="bg-gray-800/90 backdrop-blur-sm px-4 py-4">
        <div className="flex items-center justify-center gap-3">
          <Button
            size="icon"
            variant={isMuted ? "destructive" : "secondary"}
            className="h-12 w-12 rounded-full"
            onClick={() => setIsMuted(!isMuted)}
          >
            {isMuted ? <MicOff className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
          </Button>

          <Button
            size="icon"
            variant={isVideoOff ? "destructive" : "secondary"}
            className="h-12 w-12 rounded-full"
            onClick={() => setIsVideoOff(!isVideoOff)}
          >
            {isVideoOff ? <VideoOff className="w-5 h-5" /> : <Video className="w-5 h-5" />}
          </Button>

          <Button
            size="icon"
            className="h-14 w-14 rounded-full bg-red-500 hover:bg-red-600"
            onClick={handleEndCall}
          >
            <PhoneOff className="w-6 h-6" />
          </Button>

          <Button
            size="icon"
            variant="secondary"
            className="h-12 w-12 rounded-full"
            onClick={handleCopyLink}
          >
            <Share2 className="w-5 h-5" />
          </Button>

          <Button
            size="icon"
            variant="secondary"
            className="h-12 w-12 rounded-full"
          >
            <MessageSquare className="w-5 h-5" />
          </Button>
        </div>

        <div className="flex items-center justify-center gap-2 mt-3">
          <div className="flex items-center gap-1.5 text-xs text-gray-400">
            <div className="w-2 h-2 bg-green-500 rounded-full"></div>
            <span>Connection Secure</span>
          </div>
        </div>
      </div>
    </div>
  );
}
