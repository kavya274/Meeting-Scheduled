import { useNavigate } from "react-router";
import { useEffect, useState } from "react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Calendar as CalendarIcon, ChevronLeft, ChevronDown, Clock, MapPin, Video, Users as UsersIcon } from "lucide-react";
import { toast } from "sonner";

interface CalendarDay {
  date: number;
  isSelected: boolean;
  isToday: boolean;
  hasEvent: boolean;
}

interface MeetingData {
  id: string;
  title: string;
  date: number; // day of month
  time: string;
  duration: string;
  location?: string;
  meetingType: 'video' | 'in-person' | 'phone';
  description?: string;
  participants: {
    name: string;
    email: string;
    avatar: string;
  }[];
}

export function EnhancedDashboard() {
  const navigate = useNavigate();
  const [user, setUser] = useState<any>(null);
  const [currentMonth] = useState('February');
  const [selectedDate, setSelectedDate] = useState<number | null>(null);
  const [selectedMeeting, setSelectedMeeting] = useState<MeetingData | null>(null);

  // Mock meetings data
  const meetings: MeetingData[] = [
    {
      id: '1',
      title: 'Team Standup',
      date: 12,
      time: '10:00 AM - 10:30 AM',
      duration: '30 minutes',
      meetingType: 'video',
      location: 'Google Meet',
      description: 'Daily standup to sync on project progress and blockers',
      participants: [
        { name: 'Alice Johnson', email: 'alice@company.com', avatar: 'https://i.pravatar.cc/150?img=1' },
        { name: 'Bob Chen', email: 'bob@company.com', avatar: 'https://i.pravatar.cc/150?img=3' },
        { name: 'Carol Williams', email: 'carol@company.com', avatar: 'https://i.pravatar.cc/150?img=5' },
      ]
    },
    {
      id: '2',
      title: 'Product Review',
      date: 15,
      time: '2:00 PM - 3:00 PM',
      duration: '1 hour',
      meetingType: 'video',
      location: 'Google Meet',
      description: 'Review the latest product features and roadmap',
      participants: [
        { name: 'David Kim', email: 'david@company.com', avatar: 'https://i.pravatar.cc/150?img=7' },
        { name: 'Emma Davis', email: 'emma@company.com', avatar: 'https://i.pravatar.cc/150?img=9' },
        { name: 'Frank Wilson', email: 'frank@company.com', avatar: 'https://i.pravatar.cc/150?img=12' },
        { name: 'Grace Lee', email: 'grace@company.com', avatar: 'https://i.pravatar.cc/150?img=10' },
      ]
    },
    {
      id: '3',
      title: 'Client Meeting',
      date: 20,
      time: '11:00 AM - 12:00 PM',
      duration: '1 hour',
      meetingType: 'video',
      location: 'Google Meet',
      description: 'Quarterly business review with client',
      participants: [
        { name: 'Henry Brown', email: 'henry@client.com', avatar: 'https://i.pravatar.cc/150?img=13' },
        { name: 'Iris Taylor', email: 'iris@company.com', avatar: 'https://i.pravatar.cc/150?img=14' },
      ]
    },
    {
      id: '4',
      title: 'Design Workshop',
      date: 25,
      time: '3:00 PM - 5:00 PM',
      duration: '2 hours',
      meetingType: 'in-person',
      location: 'Conference Room A',
      description: 'Collaborative design session for the new dashboard',
      participants: [
        { name: 'Jack Martinez', email: 'jack@company.com', avatar: 'https://i.pravatar.cc/150?img=15' },
        { name: 'Kate Anderson', email: 'kate@company.com', avatar: 'https://i.pravatar.cc/150?img=16' },
        { name: 'Liam Garcia', email: 'liam@company.com', avatar: 'https://i.pravatar.cc/150?img=17' },
        { name: 'Mia Robinson', email: 'mia@company.com', avatar: 'https://i.pravatar.cc/150?img=18' },
        { name: 'Noah Clark', email: 'noah@company.com', avatar: 'https://i.pravatar.cc/150?img=19' },
      ]
    },
  ];

  useEffect(() => {
    const userData = localStorage.getItem('user');
    if (!userData) {
      navigate('/');
      return;
    }
    setUser(JSON.parse(userData));
  }, [navigate]);

  const teamMembers = [
    { id: 1, avatar: 'https://i.pravatar.cc/150?img=12' },
    { id: 2, avatar: 'https://i.pravatar.cc/150?img=1' },
    { id: 3, avatar: 'https://i.pravatar.cc/150?img=3' },
    { id: 4, avatar: 'https://i.pravatar.cc/150?img=5' },
    { id: 5, avatar: 'https://i.pravatar.cc/150?img=7' },
    { id: 6, avatar: 'https://i.pravatar.cc/150?img=9' },
  ];

  // Generate calendar days
  const generateCalendarDays = (): CalendarDay[] => {
    const days: CalendarDay[] = [];
    const today = 15;
    for (let i = 1; i <= 31; i++) {
      days.push({
        date: i,
        isSelected: selectedDate === i,
        isToday: i === today,
        hasEvent: meetings.some(meeting => meeting.date === i),
      });
    }
    return days;
  };

  const calendarDays = generateCalendarDays();
  const weekDays = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];

  if (!user) return null;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white px-4 py-4 flex items-center">
        <Button variant="ghost" size="icon" onClick={() => navigate('/dashboard')}>
          <ChevronLeft className="w-5 h-5" />
        </Button>
        <div className="flex-1" />
        <Button variant="ghost" size="sm" className="gap-2">
          <CalendarIcon className="w-4 h-4" />
          {currentMonth}
          <ChevronDown className="w-4 h-4" />
        </Button>
      </div>

      <div className="px-4 py-6 space-y-6">
        {/* Task Schedule Header */}
        <h1 className="text-2xl font-semibold">Task Schedule</h1>

        {/* Calendar */}
        <Card className="p-5 bg-white shadow-sm">
          {/* Week days */}
          <div className="grid grid-cols-7 gap-2 mb-4">
            {weekDays.map((day, idx) => (
              <div key={idx} className="text-center text-xs text-gray-500 font-medium">
                {day}
              </div>
            ))}
          </div>

          {/* Calendar days */}
          <div className="grid grid-cols-7 gap-2">
            {/* Empty cells for offset (starting from Monday) */}
            {[1, 2, 3, 4].map((_, idx) => (
              <div key={`empty-${idx}`} />
            ))}
            
            {calendarDays.map((day) => (
              <button
                key={day.date}
                onClick={() => {
                  if (selectedDate === day.date) {
                    setSelectedDate(null);
                  } else {
                    setSelectedDate(day.date);
                    const meeting = meetings.find(meeting => meeting.date === day.date);
                    setSelectedMeeting(meeting || null);
                  }
                }}
                className={`
                  aspect-square rounded-full flex items-center justify-center text-sm transition-all
                  ${day.isSelected 
                    ? 'bg-blue-500 text-white font-medium shadow-md hover:bg-blue-600' 
                    : day.isToday
                    ? 'bg-gray-800 text-white font-medium'
                    : 'text-gray-700 hover:bg-gray-100'
                  }
                `}
              >
                {day.date}
              </button>
            ))}
          </div>
        </Card>

        {/* Team Members */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-medium">
              {selectedMeeting ? `Participants (${selectedMeeting.participants.length})` : 'Team Members'}
            </h2>
            {!selectedMeeting && (
              <Button variant="ghost" size="sm" className="text-blue-500 text-sm">
                + Add New
              </Button>
            )}
          </div>
          
          <div className="flex items-center gap-3 overflow-x-auto pb-2">
            {selectedMeeting ? (
              selectedMeeting.participants.map((participant, idx) => (
                <div key={idx} className="flex flex-col items-center gap-2 flex-shrink-0">
                  <Avatar className="w-14 h-14 border-2 border-blue-500 shadow-md">
                    <AvatarImage src={participant.avatar} alt={participant.name} />
                    <AvatarFallback>{participant.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <span className="text-xs text-gray-600 max-w-[60px] truncate">{participant.name.split(' ')[0]}</span>
                </div>
              ))
            ) : (
              <div className="text-center w-full py-8 text-gray-400">
                <UsersIcon className="w-12 h-12 mx-auto mb-2 opacity-30" />
                <p className="text-sm">Select a date to view participants</p>
              </div>
            )}
          </div>
        </div>

        {/* Meeting Details (shown when date is selected) */}
        {selectedMeeting && (
          <Card className="p-5 bg-white shadow-sm border-2 border-blue-200">
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1">
                <Badge className="bg-blue-500 mb-2">
                  {selectedMeeting.meetingType === 'video' ? <Video className="w-3 h-3 mr-1" /> : <MapPin className="w-3 h-3 mr-1" />}
                  {selectedMeeting.meetingType}
                </Badge>
                <h3 className="font-semibold text-xl mb-1">{selectedMeeting.title}</h3>
                <p className="text-sm text-gray-600">{selectedMeeting.description}</p>
              </div>
            </div>

            <div className="space-y-3">
              {/* Time */}
              <div className="flex items-center gap-3 p-3 bg-green-50 rounded-lg border border-green-200">
                <div className="w-10 h-10 bg-green-500 rounded-lg flex items-center justify-center">
                  <Clock className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="text-xs text-green-700 font-medium">Meeting Time</p>
                  <p className="text-sm font-semibold text-green-900">{selectedMeeting.time}</p>
                  <p className="text-xs text-green-600">Duration: {selectedMeeting.duration}</p>
                </div>
              </div>

              {/* Location */}
              {selectedMeeting.location && (
                <div className="flex items-center gap-3 p-3 bg-blue-50 rounded-lg border border-blue-200">
                  <div className="w-10 h-10 bg-blue-500 rounded-lg flex items-center justify-center">
                    <MapPin className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="text-xs text-blue-700 font-medium">Location</p>
                    <p className="text-sm font-semibold text-blue-900">{selectedMeeting.location}</p>
                  </div>
                </div>
              )}

              {/* Join Button */}
              {selectedMeeting.meetingType === 'video' && (
                <Button 
                  className="w-full bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700"
                  onClick={() => {
                    window.open('https://meet.google.com/new', '_blank');
                    toast.success("Opening Google Meet...");
                  }}
                >
                  <Video className="w-4 h-4 mr-2" />
                  Join on Google Meet
                </Button>
              )}
            </div>
          </Card>
        )}

        {/* Empty state when no date selected */}
        {!selectedMeeting && selectedDate && (
          <Card className="p-8 bg-white shadow-sm text-center">
            <CalendarIcon className="w-16 h-16 mx-auto text-gray-300 mb-3" />
            <h3 className="font-medium text-gray-700 mb-2">No meetings scheduled</h3>
            <p className="text-sm text-gray-500">There are no meetings on {currentMonth} {selectedDate}</p>
          </Card>
        )}
      </div>
    </div>
  );
}