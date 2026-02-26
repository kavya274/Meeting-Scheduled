import { useState, useEffect } from "react";
import { useParams } from "react-router";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { Calendar } from "./ui/calendar";
import { Checkbox } from "./ui/checkbox";
import { Calendar as CalendarIcon, Clock, User, Check, CheckCircle } from "lucide-react";
import { format } from "date-fns";
import { toast } from "sonner";

const TIME_SLOTS = [
  "9:00 AM", "9:30 AM", "10:00 AM", "10:30 AM", "11:00 AM", "11:30 AM",
  "12:00 PM", "12:30 PM", "1:00 PM", "1:30 PM", "2:00 PM", "2:30 PM",
  "3:00 PM", "3:30 PM", "4:00 PM", "4:30 PM", "5:00 PM", "5:30 PM",
];

interface MeetingOption {
  date: string;
  times: string[];
}

export function ParticipantViewScreen() {
  const { inviteId } = useParams();
  const [meeting, setMeeting] = useState<any>(null);
  const [participantName, setParticipantName] = useState("");
  const [participantEmail, setParticipantEmail] = useState("");
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [selectedAvailability, setSelectedAvailability] = useState<{[key: string]: string[]}>({});
  const [submitted, setSubmitted] = useState(false);
  const [commonSlots, setCommonSlots] = useState<Array<{date: string, time: string}>>([]);

  useEffect(() => {
    // Mock meeting data
    const mockMeeting = {
      id: inviteId,
      title: 'Project Kickoff Discussion',
      organizer: 'John Doe',
      organizerEmail: 'john@example.com',
      options: [
        { date: '2026-02-28', times: ['2:00 PM', '3:00 PM', '4:00 PM'] },
        { date: '2026-03-01', times: ['10:00 AM', '11:00 AM', '2:00 PM'] },
      ] as MeetingOption[],
    };

    setMeeting(mockMeeting);
  }, [inviteId]);

  const handleGoogleLogin = () => {
    // Mock login
    setParticipantName("Alice Smith");
    setParticipantEmail("alice@example.com");
    setIsLoggedIn(true);
  };

  const toggleTimeSlot = (dateStr: string, time: string) => {
    const current = selectedAvailability[dateStr] || [];
    const updated = current.includes(time)
      ? current.filter(t => t !== time)
      : [...current, time];
    
    setSelectedAvailability({
      ...selectedAvailability,
      [dateStr]: updated,
    });

    // Calculate common slots dynamically
    calculateCommonSlots({
      ...selectedAvailability,
      [dateStr]: updated,
    });
  };

  const calculateCommonSlots = (availability: {[key: string]: string[]}) => {
    // Mock: assume organizer is available for all proposed times
    // In real app, this would compare with all participants' availability
    const common: Array<{date: string, time: string}> = [];
    
    Object.keys(availability).forEach(date => {
      availability[date].forEach(time => {
        common.push({ date, time });
      });
    });

    setCommonSlots(common);
  };

  const handleSubmit = () => {
    const totalSelected = Object.values(selectedAvailability).reduce(
      (sum, times) => sum + times.length,
      0
    );

    if (totalSelected === 0) {
      toast.error("Please select at least one time slot");
      return;
    }

    // Mock submission
    toast.success("Your availability has been submitted!");
    setSubmitted(true);
  };

  if (!meeting) return null;

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex flex-col items-center justify-center p-6">
        <div className="w-full max-w-md">
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-indigo-600 rounded-2xl mb-4">
              <CalendarIcon className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-2xl mb-2">Meeting Invitation</h1>
            <p className="text-gray-600">{meeting.title}</p>
            <p className="text-sm text-gray-500 mt-1">
              Organized by {meeting.organizer}
            </p>
          </div>

          <Card className="p-6">
            <p className="text-sm text-gray-600 mb-4 text-center">
              Please sign in to view and respond to this meeting invitation
            </p>
            
            <Button
              onClick={handleGoogleLogin}
              className="w-full h-12 text-base bg-white hover:bg-gray-50 text-gray-800 border border-gray-300 shadow-sm"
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
          </Card>
        </div>
      </div>
    );
  }

  if (submitted) {
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-6">
        <Card className="w-full max-w-md p-8 text-center">
          <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
            <Check className="w-8 h-8 text-white" />
          </div>
          <h2 className="text-xl mb-2">Availability Submitted!</h2>
          <p className="text-sm text-gray-600 mb-6">
            Thank you for submitting your availability. The meeting organizer will be notified and will confirm a final time.
          </p>

          {commonSlots.length > 0 && (
            <div className="text-left">
              <h3 className="text-sm font-medium mb-2">Potential Meeting Times:</h3>
              <div className="space-y-2">
                {commonSlots.slice(0, 3).map((slot, idx) => (
                  <div key={idx} className="flex items-center gap-2 text-sm p-2 bg-green-50 rounded-lg">
                    <Clock className="w-4 h-4 text-green-600" />
                    <span>{format(new Date(slot.date), 'MMM dd, yyyy')} at {slot.time}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="px-4 py-3">
          <h1 className="text-lg font-medium">{meeting.title}</h1>
          <p className="text-sm text-gray-500">Organized by {meeting.organizer}</p>
        </div>
      </div>

      {/* Content */}
      <div className="p-4 space-y-4 pb-24">
        {/* User Info */}
        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-indigo-100 rounded-full flex items-center justify-center">
              <User className="w-5 h-5 text-indigo-600" />
            </div>
            <div>
              <p className="text-sm font-medium">{participantName}</p>
              <p className="text-xs text-gray-500">{participantEmail}</p>
            </div>
          </div>
        </Card>

        {/* Instructions */}
        <Card className="p-4 bg-gradient-to-br from-blue-50 to-indigo-50 border-blue-200">
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center flex-shrink-0">
              <Clock className="w-4 h-4 text-white" />
            </div>
            <div>
              <h3 className="text-sm font-medium text-blue-900 mb-1">How it works</h3>
              <ol className="text-xs text-blue-800 space-y-1">
                <li>1. Select ALL times you're available below</li>
                <li>2. Tap "Submit Availability" when done</li>
                <li>3. The organizer will see common times</li>
                <li>4. You'll be notified when a time is confirmed</li>
              </ol>
            </div>
          </div>
        </Card>

        {/* Common Times Preview */}
        {commonSlots.length > 0 && (
          <Card className="p-4 bg-green-50 border-green-200">
            <div className="flex items-center gap-2 mb-2">
              <Check className="w-4 h-4 text-green-600" />
              <h3 className="text-sm font-medium text-green-900">
                {commonSlots.length} Common Time{commonSlots.length > 1 ? 's' : ''} Found!
              </h3>
            </div>
            <p className="text-xs text-green-700 mb-2">
              These times work for you and other participants:
            </p>
            <div className="space-y-1">
              {commonSlots.slice(0, 2).map((slot, idx) => (
                <div key={idx} className="flex items-center gap-2 text-xs text-green-800 bg-white/50 rounded px-2 py-1">
                  <CheckCircle className="w-3 h-3" />
                  <span>{format(new Date(slot.date), 'MMM dd')} at {slot.time}</span>
                </div>
              ))}
              {commonSlots.length > 2 && (
                <p className="text-xs text-green-600">+{commonSlots.length - 2} more</p>
              )}
            </div>
          </Card>
        )}

        {/* Date Options */}
        {meeting.options.map((option: MeetingOption, idx: number) => (
          <Card key={idx} className="p-4">
            <div className="flex items-center gap-2 mb-3">
              <CalendarIcon className="w-4 h-4 text-gray-500" />
              <h3 className="text-sm font-medium">
                {format(new Date(option.date), 'EEEE, MMMM dd, yyyy')}
              </h3>
            </div>

            <div className="grid grid-cols-3 gap-2">
              {option.times.map((time) => {
                const isSelected = (selectedAvailability[option.date] || []).includes(time);
                const isCommon = commonSlots.some(
                  slot => slot.date === option.date && slot.time === time
                );

                return (
                  <Button
                    key={time}
                    variant={isSelected ? "default" : "outline"}
                    size="sm"
                    onClick={() => toggleTimeSlot(option.date, time)}
                    className={`text-xs h-10 ${isCommon ? 'ring-2 ring-green-400' : ''}`}
                  >
                    <Clock className="w-3 h-3 mr-1" />
                    {time}
                  </Button>
                );
              })}
            </div>
          </Card>
        ))}
      </div>

      {/* Bottom Action Bar */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-4">
        <Button onClick={handleSubmit} className="w-full h-12 text-base">
          <Check className="w-5 h-5 mr-2" />
          Submit Availability
        </Button>
        <p className="text-xs text-gray-500 text-center mt-2">
          The organizer will receive your availability instantly
        </p>
      </div>
    </div>
  );
}