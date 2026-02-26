import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { ArrowLeft, Calendar, Clock, Users, Check, Share2, Bell, MapPin, Video, Edit, Trash2 } from "lucide-react";
import { format } from "date-fns";
import { toast } from "sonner";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "./ui/alert-dialog";

interface TimeSlot {
  date: string;
  time: string;
  availableCount: number;
  totalParticipants: number;
  participants: string[];
}

interface Participant {
  email: string;
  hasResponded: boolean;
  avatar?: string;
}

export function MeetingDetailsScreen() {
  const navigate = useNavigate();
  const { id } = useParams();
  const [meeting, setMeeting] = useState<any>(null);
  const [commonSlots, setCommonSlots] = useState<TimeSlot[]>([]);
  const [participants, setParticipants] = useState<Participant[]>([]);
  const [hasNewNotifications, setHasNewNotifications] = useState(true);

  useEffect(() => {
    // Mock meeting data
    const mockMeeting = {
      id: id,
      title: 'Project Kickoff Discussion',
      createdBy: 'user-1',
      status: 'pending',
    };

    const mockParticipants: Participant[] = [
      { email: 'alice@example.com', hasResponded: true, avatar: 'https://i.pravatar.cc/150?img=1' },
      { email: 'bob@example.com', hasResponded: false },
    ];

    const mockCommonSlots: TimeSlot[] = [
      {
        date: '2026-02-28',
        time: '2:00 PM',
        availableCount: 2,
        totalParticipants: 2,
        participants: ['alice@example.com', 'You'],
      },
      {
        date: '2026-02-28',
        time: '3:00 PM',
        availableCount: 2,
        totalParticipants: 2,
        participants: ['alice@example.com', 'You'],
      },
      {
        date: '2026-03-01',
        time: '10:00 AM',
        availableCount: 1,
        totalParticipants: 2,
        participants: ['You'],
      },
    ];

    setMeeting(mockMeeting);
    setParticipants(mockParticipants);
    setCommonSlots(mockCommonSlots);
  }, [id]);

  const handleConfirmSlot = (slot: TimeSlot) => {
    toast.success("Meeting confirmed! Notifications sent to all participants.");
    setMeeting({ ...meeting, status: 'confirmed', confirmedTime: `${format(new Date(slot.date), 'MMM dd, yyyy')} at ${slot.time}` });
  };

  const handleShareInvite = () => {
    const inviteLink = `${window.location.origin}/invite/${id}`;
    navigator.clipboard.writeText(inviteLink);
    toast.success("Invite link copied to clipboard!");
  };

  const clearNotifications = () => {
    setHasNewNotifications(false);
  };

  if (!meeting) return null;

  const respondedCount = participants.filter(p => p.hasResponded).length;
  const bestSlots = commonSlots.filter(slot => slot.availableCount === slot.totalParticipants);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="px-4 py-3 flex items-center gap-3">
          <Button variant="ghost" size="icon" onClick={() => navigate('/dashboard')}>
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <div className="flex-1">
            <h1 className="text-lg font-medium">{meeting.title}</h1>
          </div>
          {hasNewNotifications && (
            <Button variant="ghost" size="icon" onClick={clearNotifications} className="relative">
              <Bell className="w-5 h-5" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
            </Button>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="p-4 space-y-4 pb-6">
        {/* Status Banner */}
        {hasNewNotifications && (
          <Card className="p-3 bg-blue-50 border-blue-200">
            <div className="flex items-start gap-3">
              <Bell className="w-5 h-5 text-blue-600 mt-0.5" />
              <div className="flex-1">
                <p className="text-sm font-medium text-blue-900">New responses received</p>
                <p className="text-xs text-blue-700 mt-0.5">Alice has submitted their availability</p>
              </div>
            </div>
          </Card>
        )}

        {/* Participants */}
        <Card className="p-4">
          <div className="flex items-center gap-2 mb-3">
            <Users className="w-4 h-4 text-gray-500" />
            <h3 className="text-sm font-medium">Participants</h3>
            <Badge variant="secondary" className="ml-auto">
              {respondedCount}/{participants.length} responded
            </Badge>
          </div>

          <div className="space-y-2">
            {participants.map((participant, idx) => (
              <div key={idx} className="flex items-center gap-3 p-2 rounded-lg bg-gray-50">
                <Avatar className="w-8 h-8">
                  {participant.avatar && <AvatarImage src={participant.avatar} />}
                  <AvatarFallback>{participant.email.charAt(0).toUpperCase()}</AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <p className="text-sm">{participant.email}</p>
                </div>
                {participant.hasResponded ? (
                  <Badge variant="default" className="bg-green-500 text-white">
                    <Check className="w-3 h-3 mr-1" />
                    Responded
                  </Badge>
                ) : (
                  <Badge variant="secondary">Pending</Badge>
                )}
              </div>
            ))}
          </div>

          <Button
            variant="outline"
            className="w-full mt-3"
            onClick={handleShareInvite}
          >
            <Share2 className="w-4 h-4 mr-2" />
            Share Invite Link
          </Button>
        </Card>

        {/* Common Available Times */}
        <Card className="p-4">
          <div className="flex items-center gap-2 mb-3">
            <Calendar className="w-4 h-4 text-gray-500" />
            <h3 className="text-sm font-medium">Common Available Times</h3>
          </div>

          {bestSlots.length > 0 && (
            <div className="mb-3 p-2 bg-green-50 border border-green-200 rounded-lg">
              <p className="text-xs text-green-800 font-medium">
                ✨ {bestSlots.length} slot{bestSlots.length > 1 ? 's' : ''} when everyone is available
              </p>
            </div>
          )}

          <div className="space-y-2">
            {commonSlots.map((slot, idx) => {
              const isFullyAvailable = slot.availableCount === slot.totalParticipants;
              return (
                <div
                  key={idx}
                  className={`p-3 rounded-lg border ${
                    isFullyAvailable ? 'border-green-300 bg-green-50' : 'border-gray-200 bg-white'
                  }`}
                >
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <Clock className="w-4 h-4 text-gray-500" />
                        <span className="font-medium text-sm">
                          {format(new Date(slot.date), 'MMM dd, yyyy')} at {slot.time}
                        </span>
                      </div>
                      <p className="text-xs text-gray-600 mt-1">
                        {slot.availableCount}/{slot.totalParticipants} available: {slot.participants.join(', ')}
                      </p>
                    </div>
                  </div>

                  {meeting.status === 'pending' && isFullyAvailable && (
                    <Button
                      className="w-full mt-2"
                      size="sm"
                      onClick={() => handleConfirmSlot(slot)}
                    >
                      <Check className="w-4 h-4 mr-2" />
                      Confirm This Time
                    </Button>
                  )}
                </div>
              );
            })}

            {commonSlots.length === 0 && (
              <div className="text-center py-6 text-gray-500">
                <Calendar className="w-10 h-10 mx-auto mb-2 text-gray-300" />
                <p className="text-sm">No availability submitted yet</p>
                <p className="text-xs text-gray-400 mt-1">
                  Waiting for participants to respond
                </p>
              </div>
            )}
          </div>
        </Card>

        {meeting.status === 'confirmed' && (
          <Card className="p-4 bg-green-50 border-green-200">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center">
                <Check className="w-6 h-6 text-white" />
              </div>
              <div className="flex-1">
                <h3 className="font-medium text-green-900 mb-1">Meeting Confirmed!</h3>
                <p className="text-sm text-green-800">{meeting.confirmedTime}</p>
                <p className="text-xs text-green-700 mt-1">All participants have been notified</p>
              </div>
            </div>
          </Card>
        )}
      </div>
    </div>
  );
}