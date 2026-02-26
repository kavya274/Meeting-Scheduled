import { useState } from "react";
import { useNavigate } from "react-router";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { Calendar } from "./ui/calendar";
import { Textarea } from "./ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { ArrowLeft, Calendar as CalendarIcon, Clock, Mail, X, Send, MapPin, Video } from "lucide-react";
import { format } from "date-fns";
import { toast } from "sonner";

const TIME_SLOTS = [
  "9:00 AM", "9:30 AM", "10:00 AM", "10:30 AM", "11:00 AM", "11:30 AM",
  "12:00 PM", "12:30 PM", "1:00 PM", "1:30 PM", "2:00 PM", "2:30 PM",
  "3:00 PM", "3:30 PM", "4:00 PM", "4:30 PM", "5:00 PM", "5:30 PM",
];

export function CreateMeetingScreen() {
  const navigate = useNavigate();
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [duration, setDuration] = useState("30");
  const [location, setLocation] = useState("");
  const [meetingType, setMeetingType] = useState<"in-person" | "video" | "phone">("video");
  const [selectedDates, setSelectedDates] = useState<Date[]>([]);
  const [selectedTimeSlots, setSelectedTimeSlots] = useState<string[]>([]);
  const [emailInput, setEmailInput] = useState("");
  const [participants, setParticipants] = useState<string[]>([]);
  const [showCalendar, setShowCalendar] = useState(false);

  const handleDateSelect = (date: Date | undefined) => {
    if (!date) return;
    
    const dateString = format(date, 'yyyy-MM-dd');
    const existingIndex = selectedDates.findIndex(
      d => format(d, 'yyyy-MM-dd') === dateString
    );

    if (existingIndex >= 0) {
      setSelectedDates(selectedDates.filter((_, i) => i !== existingIndex));
    } else {
      setSelectedDates([...selectedDates, date]);
    }
  };

  const toggleTimeSlot = (time: string) => {
    if (selectedTimeSlots.includes(time)) {
      setSelectedTimeSlots(selectedTimeSlots.filter(t => t !== time));
    } else {
      setSelectedTimeSlots([...selectedTimeSlots, time]);
    }
  };

  const addParticipant = () => {
    const email = emailInput.trim();
    if (email && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      if (!participants.includes(email)) {
        setParticipants([...participants, email]);
        setEmailInput("");
      } else {
        toast.error("Email already added");
      }
    } else {
      toast.error("Please enter a valid email");
    }
  };

  const removeParticipant = (email: string) => {
    setParticipants(participants.filter(p => p !== email));
  };

  const handleSendInvites = () => {
    if (!title.trim()) {
      toast.error("Please enter a meeting title");
      return;
    }
    if (selectedDates.length === 0) {
      toast.error("Please select at least one date");
      return;
    }
    if (selectedTimeSlots.length === 0) {
      toast.error("Please select at least one time slot");
      return;
    }
    if (participants.length === 0) {
      toast.error("Please add at least one participant");
      return;
    }

    // Save meeting to localStorage
    const meetings = JSON.parse(localStorage.getItem('meetings') || '[]');
    const newMeeting = {
      id: `meeting-${Date.now()}`,
      title,
      description,
      duration,
      location,
      meetingType,
      createdBy: 'user-1',
      participants,
      dates: selectedDates.map(d => format(d, 'yyyy-MM-dd')),
      timeSlots: selectedTimeSlots,
      status: 'pending',
      responseCount: 0,
      totalParticipants: participants.length,
      createdAt: new Date().toISOString(),
    };
    
    meetings.push(newMeeting);
    localStorage.setItem('meetings', JSON.stringify(meetings));

    // Mock sending invites
    toast.success("Meeting invites sent successfully!");
    setTimeout(() => navigate('/dashboard'), 1000);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="px-4 py-3 flex items-center gap-3">
          <Button variant="ghost" size="icon" onClick={() => navigate('/dashboard')}>
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <h1 className="text-lg font-medium">Create Meeting</h1>
        </div>
      </div>

      {/* Content */}
      <div className="p-4 space-y-6 pb-24">
        {/* Meeting Title */}
        <Card className="p-4">
          <Label htmlFor="title" className="text-sm mb-2 block">Meeting Title</Label>
          <Input
            id="title"
            placeholder="e.g., Project Planning Discussion"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="text-base"
          />
        </Card>

        {/* Meeting Description */}
        <Card className="p-4">
          <Label htmlFor="description" className="text-sm mb-2 block">Description (Optional)</Label>
          <Textarea
            id="description"
            placeholder="Add meeting agenda or details..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="text-base min-h-[80px]"
          />
        </Card>

        {/* Duration & Meeting Type */}
        <div className="grid grid-cols-2 gap-3">
          <Card className="p-4">
            <Label className="text-sm mb-2 block">Duration</Label>
            <Select value={duration} onValueChange={setDuration}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="15">15 min</SelectItem>
                <SelectItem value="30">30 min</SelectItem>
                <SelectItem value="45">45 min</SelectItem>
                <SelectItem value="60">1 hour</SelectItem>
                <SelectItem value="90">1.5 hours</SelectItem>
                <SelectItem value="120">2 hours</SelectItem>
              </SelectContent>
            </Select>
          </Card>

          <Card className="p-4">
            <Label className="text-sm mb-2 block">Type</Label>
            <Select value={meetingType} onValueChange={(v: any) => setMeetingType(v)}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="video">
                  <div className="flex items-center gap-2">
                    <Video className="w-4 h-4" />
                    <span>Video</span>
                  </div>
                </SelectItem>
                <SelectItem value="in-person">
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4" />
                    <span>In-person</span>
                  </div>
                </SelectItem>
                <SelectItem value="phone">Phone</SelectItem>
              </SelectContent>
            </Select>
          </Card>
        </div>

        {/* Location/Link */}
        {(meetingType === 'in-person' || meetingType === 'video') && (
          <Card className="p-4">
            <Label htmlFor="location" className="text-sm mb-2 block flex items-center gap-2">
              {meetingType === 'video' ? <Video className="w-4 h-4" /> : <MapPin className="w-4 h-4" />}
              {meetingType === 'video' ? 'Video Link (Optional)' : 'Location (Optional)'}
            </Label>
            <Input
              id="location"
              placeholder={meetingType === 'video' ? 'e.g., Zoom, Google Meet link' : 'e.g., Conference Room A'}
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="text-base"
            />
          </Card>
        )}

        {/* Select Dates */}
        <Card className="p-4">
          <div className="flex items-center justify-between mb-3">
            <Label className="text-sm">Available Dates</Label>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setShowCalendar(!showCalendar)}
            >
              <CalendarIcon className="w-4 h-4 mr-2" />
              {selectedDates.length > 0 ? `${selectedDates.length} selected` : 'Select dates'}
            </Button>
          </div>

          {showCalendar && (
            <div className="border rounded-lg p-3 bg-white">
              <Calendar
                mode="single"
                selected={selectedDates[0]}
                onSelect={handleDateSelect}
                className="mx-auto"
              />
            </div>
          )}

          {selectedDates.length > 0 && (
            <div className="flex flex-wrap gap-2 mt-3">
              {selectedDates.map((date, idx) => (
                <Badge key={idx} variant="secondary" className="pl-2 pr-1">
                  {format(date, 'MMM dd, yyyy')}
                  <button
                    onClick={() => handleDateSelect(date)}
                    className="ml-1 hover:bg-gray-300 rounded-full p-0.5"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </Badge>
              ))}
            </div>
          )}
        </Card>

        {/* Select Time Slots */}
        <Card className="p-4">
          <div className="flex items-center gap-2 mb-3">
            <Clock className="w-4 h-4 text-gray-500" />
            <Label className="text-sm">Available Time Slots</Label>
          </div>
          <p className="text-xs text-gray-500 mb-3">Select all times you're available</p>
          
          <div className="grid grid-cols-3 gap-2">
            {TIME_SLOTS.map((time) => (
              <Button
                key={time}
                variant={selectedTimeSlots.includes(time) ? "default" : "outline"}
                size="sm"
                onClick={() => toggleTimeSlot(time)}
                className="text-xs h-9"
              >
                {time}
              </Button>
            ))}
          </div>
        </Card>

        {/* Add Participants */}
        <Card className="p-4">
          <div className="flex items-center gap-2 mb-3">
            <Mail className="w-4 h-4 text-gray-500" />
            <Label className="text-sm">Invite Participants</Label>
          </div>

          <div className="flex gap-2 mb-3">
            <Input
              placeholder="email@example.com"
              value={emailInput}
              onChange={(e) => setEmailInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && addParticipant()}
              className="text-base"
            />
            <Button onClick={addParticipant} size="sm">Add</Button>
          </div>

          {participants.length > 0 && (
            <div className="space-y-2">
              {participants.map((email) => (
                <div
                  key={email}
                  className="flex items-center justify-between bg-gray-50 rounded-lg px-3 py-2"
                >
                  <span className="text-sm">{email}</span>
                  <button
                    onClick={() => removeParticipant(email)}
                    className="text-gray-400 hover:text-gray-600"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </Card>
      </div>

      {/* Bottom Action Bar */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-4">
        <Button onClick={handleSendInvites} className="w-full h-12 text-base">
          <Send className="w-5 h-5 mr-2" />
          Send Invites
        </Button>
      </div>
    </div>
  );
}