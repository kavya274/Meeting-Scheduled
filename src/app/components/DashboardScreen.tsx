import { useNavigate } from "react-router";
import { useEffect, useState } from "react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Calendar, Plus, Users, Clock, Bell, LogOut, UserPlus, Video, Trash2, CheckCircle, XCircle, MapPin, FileText, ExternalLink, Copy, Share2 } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "./ui/dialog";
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
import { toast } from "sonner";
import { Separator } from "./ui/separator";

interface Meeting {
  id: string;
  title: string;
  createdBy: string;
  participants: string[];
  status: 'pending' | 'confirmed';
  confirmedTime?: string;
  responseCount: number;
  totalParticipants: number;
  hasNewResponses?: boolean;
  meetingType?: 'video' | 'in-person' | 'phone';
  description?: string;
  location?: string;
  duration?: string;
  confirmedDate?: string;
}

interface Invitation {
  id: string;
  title: string;
  organizer: string;
  organizerEmail: string;
  status: 'pending' | 'accepted' | 'declined' | 'responded';
  meetingType?: 'video' | 'in-person' | 'phone';
  confirmedTime?: string;
  description?: string;
  location?: string;
}

interface ParticipantDetail {
  name: string;
  email: string;
  avatar: string;
  hasResponded: boolean;
  responseTime?: string;
}

export function DashboardScreen() {
  const navigate = useNavigate();
  const [user, setUser] = useState<any>(null);
  const [meetings, setMeetings] = useState<Meeting[]>([]);
  const [invitations, setInvitations] = useState<Invitation[]>([]);
  const [selectedMeeting, setSelectedMeeting] = useState<Meeting | null>(null);
  const [showMeetingModal, setShowMeetingModal] = useState(false);
  const [participantDetails, setParticipantDetails] = useState<ParticipantDetail[]>([]);

  useEffect(() => {
    const userData = localStorage.getItem('user');
    if (!userData) {
      navigate('/');
      return;
    }
    setUser(JSON.parse(userData));

    // Load meetings from localStorage
    const storedMeetings = JSON.parse(localStorage.getItem('meetings') || '[]');
    
    // If no stored meetings, use mock data
    if (storedMeetings.length === 0) {
      const mockMeetings: Meeting[] = [
        {
          id: 'mock-meeting-1',
          title: 'Team Standup',
          createdBy: 'user-1',
          participants: ['alice@company.com', 'bob@company.com', 'carol@company.com'],
          status: 'confirmed',
          confirmedTime: '10:00 AM - 11:00 AM',
          confirmedDate: 'Tomorrow, March 16, 2024',
          responseCount: 3,
          totalParticipants: 3,
          meetingType: 'video',
          description: 'Daily standup to sync on project progress and blockers',
          location: 'https://meet.app/team-standup',
          duration: '30 minutes',
        },
      ];
      setMeetings(mockMeetings);
    } else {
      // Map stored meetings to display format
      const formattedMeetings = storedMeetings.map((m: any) => ({
        id: m.id,
        title: m.title,
        createdBy: m.createdBy,
        participants: m.participants || [],
        status: m.status || 'pending',
        confirmedTime: m.confirmedTime,
        responseCount: m.responseCount || 0,
        totalParticipants: m.totalParticipants || m.participants?.length || 0,
        hasNewResponses: m.hasNewResponses || false,
        meetingType: m.meetingType || 'video',
        description: m.description,
        location: m.location,
        duration: m.duration,
        confirmedDate: m.confirmedDate,
      }));
      setMeetings(formattedMeetings);
    }

    // Load invitations
    const storedInvitations = JSON.parse(localStorage.getItem('invitations') || '[]');
    if (storedInvitations.length === 0) {
      // Mock invitations
      const mockInvitations: Invitation[] = [
        {
          id: 'invite-1',
          title: 'Q1 Planning Session',
          organizer: 'Sarah Johnson',
          organizerEmail: 'sarah@company.com',
          status: 'pending',
          meetingType: 'video',
        },
        {
          id: 'invite-2',
          title: 'Product Review Meeting',
          organizer: 'Mike Chen',
          organizerEmail: 'mike@company.com',
          status: 'responded',
          meetingType: 'in-person',
        },
      ];
      setInvitations(mockInvitations);
      localStorage.setItem('invitations', JSON.stringify(mockInvitations));
    } else {
      setInvitations(storedInvitations);
    }
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('user');
    navigate('/');
  };

  const handleDeleteMeeting = (meetingId: string) => {
    const updatedMeetings = meetings.filter(m => m.id !== meetingId);
    setMeetings(updatedMeetings);
    localStorage.setItem('meetings', JSON.stringify(updatedMeetings));
    toast.success("Meeting deleted successfully");
  };

  const handleAcceptInvite = (inviteId: string) => {
    navigate(`/invite/${inviteId}`);
  };

  const handleDeclineInvite = (inviteId: string) => {
    const updatedInvitations = invitations.map(inv => 
      inv.id === inviteId ? { ...inv, status: 'declined' as const } : inv
    );
    setInvitations(updatedInvitations);
    localStorage.setItem('invitations', JSON.stringify(updatedInvitations));
    toast.success("Invitation declined");
  };

  const handleDeleteInvite = (inviteId: string) => {
    const updatedInvitations = invitations.filter(inv => inv.id !== inviteId);
    setInvitations(updatedInvitations);
    localStorage.setItem('invitations', JSON.stringify(updatedInvitations));
    toast.success("Invitation removed");
  };

  const handleJoinMeeting = (meetingId: string) => {
    // Redirect to Google Meet
    const meetLink = `https://meet.google.com/new`;
    window.open(meetLink, '_blank');
    toast.success("Opening Google Meet...");
  };

  const handleMeetingCardClick = (meeting: Meeting, e: React.MouseEvent) => {
    // Only show modal for confirmed meetings
    if (meeting.status === 'confirmed') {
      e.stopPropagation();
      setSelectedMeeting(meeting);
      
      // Generate mock participant details
      const mockParticipants: ParticipantDetail[] = [
        {
          name: 'Alice Johnson',
          email: 'alice@company.com',
          avatar: 'https://i.pravatar.cc/150?img=1',
          hasResponded: true,
          responseTime: '2 hours ago',
        },
        {
          name: 'Bob Chen',
          email: 'bob@company.com',
          avatar: 'https://i.pravatar.cc/150?img=3',
          hasResponded: true,
          responseTime: '5 hours ago',
        },
        {
          name: 'Carol Williams',
          email: 'carol@company.com',
          avatar: 'https://i.pravatar.cc/150?img=5',
          hasResponded: true,
          responseTime: '1 day ago',
        },
      ];
      setParticipantDetails(mockParticipants);
      setShowMeetingModal(true);
    } else {
      navigate(`/meeting/${meeting.id}`);
    }
  };

  const copyMeetingLink = () => {
    const link = `${window.location.origin}/video-call/${selectedMeeting?.id}`;
    navigator.clipboard.writeText(link);
    toast.success("Meeting link copied!");
  };

  const shareMeetingDetails = () => {
    if (navigator.share && selectedMeeting) {
      navigator.share({
        title: selectedMeeting.title,
        text: `Join our meeting: ${selectedMeeting.title}`,
        url: `${window.location.origin}/video-call/${selectedMeeting.id}`,
      }).catch(() => {
        copyMeetingLink();
      });
    } else {
      copyMeetingLink();
    }
  };

  if (!user) return null;

  const pendingInvites = invitations.filter(inv => inv.status === 'pending').length;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Avatar className="w-10 h-10">
              <AvatarImage src={user.picture} alt={user.name} />
              <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
            </Avatar>
            <div>
              <h2 className="text-sm font-medium">{user.name}</h2>
              <p className="text-xs text-gray-500">{user.email}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button 
              variant="ghost" 
              size="icon"
              onClick={() => navigate('/calendar-view')}
              className="text-blue-500"
            >
              <Calendar className="w-5 h-5" />
            </Button>
            <Button variant="ghost" size="icon" onClick={handleLogout}>
              <LogOut className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-4 pb-24">
        <Tabs defaultValue="my-meetings" className="w-full">
          <TabsList className="w-full grid grid-cols-2 mb-4">
            <TabsTrigger value="my-meetings">My Meetings</TabsTrigger>
            <TabsTrigger value="invitations" className="relative">
              Invitations
              {pendingInvites > 0 && (
                <Badge className="ml-2 h-5 w-5 p-0 flex items-center justify-center bg-red-500">
                  {pendingInvites}
                </Badge>
              )}
            </TabsTrigger>
          </TabsList>

          {/* My Meetings Tab */}
          <TabsContent value="my-meetings" className="mt-0">
            <div className="space-y-3">
              {meetings.map((meeting) => (
                <Card
                  key={meeting.id}
                  className={`p-0 overflow-hidden border-0 shadow-md transition-all hover:shadow-lg ${
                    meeting.status === 'confirmed' 
                      ? 'bg-gradient-to-br from-green-50 to-emerald-50' 
                      : 'bg-white'
                  }`}
                >
                  <div className="p-4">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex-1" onClick={(e) => handleMeetingCardClick(meeting, e)} role="button">
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className="font-semibold text-lg">{meeting.title}</h3>
                          {meeting.hasNewResponses && (
                            <Badge variant="default" className="bg-red-500 text-white h-5 px-1.5 animate-pulse">
                              <Bell className="w-3 h-3" />
                            </Badge>
                          )}
                        </div>
                        {meeting.status === 'confirmed' && meeting.confirmedTime && (
                          <div className="flex items-center gap-1.5 text-sm text-green-700 mb-2 font-medium">
                            <Clock className="w-4 h-4" />
                            <span>{meeting.confirmedTime}</span>
                          </div>
                        )}
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge 
                          variant={meeting.status === 'confirmed' ? 'default' : 'secondary'}
                          className={meeting.status === 'confirmed' ? 'bg-green-600 hover:bg-green-700' : ''}
                        >
                          {meeting.status === 'confirmed' ? '✓ Confirmed' : 'Pending'}
                        </Badge>
                      </div>
                    </div>

                    <div className="flex items-center gap-4 text-sm text-gray-600 mb-4">
                      <div className="flex items-center gap-1.5 bg-white/60 rounded-full px-3 py-1">
                        <Users className="w-4 h-4 text-blue-600" />
                        <span className="font-medium">{meeting.participants.length} invited</span>
                      </div>
                      <div className="flex items-center gap-1.5 bg-white/60 rounded-full px-3 py-1">
                        <Calendar className="w-4 h-4 text-purple-600" />
                        <span className="font-medium">{meeting.responseCount}/{meeting.totalParticipants} responded</span>
                      </div>
                    </div>

                    <div className="flex gap-2">
                      {meeting.status === 'confirmed' && meeting.meetingType === 'video' && (
                        <Button 
                          size="sm" 
                          className="flex-1 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 shadow-md"
                          onClick={() => handleJoinMeeting(meeting.id)}
                        >
                          <Video className="w-4 h-4 mr-2" />
                          Join on Google Meet
                        </Button>
                      )}
                      <AlertDialog>
                        <AlertDialogTrigger asChild>
                          <Button variant="outline" size="sm" className={`border-gray-300 hover:bg-red-50 hover:border-red-300 ${meeting.status === 'confirmed' && meeting.meetingType === 'video' ? '' : 'flex-1'}`}>
                            <Trash2 className="w-4 h-4 mr-2" />
                            Delete
                          </Button>
                        </AlertDialogTrigger>
                        <AlertDialogContent>
                          <AlertDialogHeader>
                            <AlertDialogTitle>Delete Meeting?</AlertDialogTitle>
                            <AlertDialogDescription>
                              This will permanently delete "{meeting.title}" and notify all participants. This action cannot be undone.
                            </AlertDialogDescription>
                          </AlertDialogHeader>
                          <AlertDialogFooter>
                            <AlertDialogCancel>Cancel</AlertDialogCancel>
                            <AlertDialogAction onClick={() => handleDeleteMeeting(meeting.id)} className="bg-red-500 hover:bg-red-600">
                              Delete
                            </AlertDialogAction>
                          </AlertDialogFooter>
                        </AlertDialogContent>
                      </AlertDialog>
                    </div>
                  </div>
                </Card>
              ))}

              {meetings.length === 0 && (
                <div className="text-center py-12">
                  <Calendar className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                  <p className="text-gray-500 mb-4">No meetings yet</p>
                  <p className="text-sm text-gray-400">Create your first meeting to get started</p>
                </div>
              )}
            </div>
          </TabsContent>

          {/* Invitations Tab */}
          <TabsContent value="invitations" className="mt-0">
            <div className="space-y-3">
              {invitations.map((invite) => (
                <Card key={invite.id} className="p-4">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1">
                      <h3 className="font-medium mb-1">{invite.title}</h3>
                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <UserPlus className="w-4 h-4" />
                        <span>Invited by {invite.organizer}</span>
                      </div>
                      {invite.confirmedTime && (
                        <div className="flex items-center gap-1.5 text-sm text-green-600 mt-2">
                          <Clock className="w-4 h-4" />
                          <span>{invite.confirmedTime}</span>
                        </div>
                      )}
                    </div>
                    <Badge 
                      variant={
                        invite.status === 'pending' ? 'secondary' : 
                        invite.status === 'accepted' || invite.status === 'responded' ? 'default' : 
                        'destructive'
                      }
                    >
                      {invite.status === 'responded' ? 'Responded' : invite.status}
                    </Badge>
                  </div>

                  {invite.status === 'pending' && (
                    <div className="flex gap-2">
                      <Button 
                        size="sm" 
                        className="flex-1 bg-green-600 hover:bg-green-700"
                        onClick={() => handleAcceptInvite(invite.id)}
                      >
                        <CheckCircle className="w-4 h-4 mr-2" />
                        Respond
                      </Button>
                      <AlertDialog>
                        <AlertDialogTrigger asChild>
                          <Button variant="outline" size="sm" className="flex-1">
                            <XCircle className="w-4 h-4 mr-2" />
                            Decline
                          </Button>
                        </AlertDialogTrigger>
                        <AlertDialogContent>
                          <AlertDialogHeader>
                            <AlertDialogTitle>Decline Invitation?</AlertDialogTitle>
                            <AlertDialogDescription>
                              Are you sure you want to decline "{invite.title}"? The organizer will be notified.
                            </AlertDialogDescription>
                          </AlertDialogHeader>
                          <AlertDialogFooter>
                            <AlertDialogCancel>Cancel</AlertDialogCancel>
                            <AlertDialogAction onClick={() => handleDeclineInvite(invite.id)}>
                              Decline
                            </AlertDialogAction>
                          </AlertDialogFooter>
                        </AlertDialogContent>
                      </AlertDialog>
                    </div>
                  )}

                  {invite.status === 'responded' && invite.meetingType === 'video' && invite.confirmedTime && (
                    <Button 
                      size="sm" 
                      className="w-full"
                      onClick={() => handleJoinMeeting(invite.id)}
                    >
                      <Video className="w-4 h-4 mr-2" />
                      Join Meeting
                    </Button>
                  )}

                  {(invite.status === 'declined' || invite.status === 'responded') && (
                    <Button 
                      variant="outline" 
                      size="sm" 
                      className="w-full"
                      onClick={() => handleDeleteInvite(invite.id)}
                    >
                      <Trash2 className="w-4 h-4 mr-2" />
                      Remove
                    </Button>
                  )}
                </Card>
              ))}

              {invitations.length === 0 && (
                <div className="text-center py-12">
                  <UserPlus className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                  <p className="text-gray-500 mb-2">No invitations</p>
                  <p className="text-sm text-gray-400">Meeting invites will appear here</p>
                </div>
              )}
            </div>
          </TabsContent>
        </Tabs>
      </div>

      {/* Floating Action Button */}
      <div className="fixed bottom-6 right-6">
        <Button
          onClick={() => navigate('/create-meeting')}
          className="h-14 w-14 rounded-full shadow-lg"
          size="icon"
        >
          <Plus className="w-6 h-6" />
        </Button>
      </div>

      {/* Meeting Modal */}
      {showMeetingModal && selectedMeeting && (
        <Dialog open={showMeetingModal} onOpenChange={setShowMeetingModal}>
          <DialogContent className="max-w-md max-h-[90vh] overflow-y-auto">
            {/* Header with gradient */}
            <div className="bg-gradient-to-br from-indigo-500 to-purple-600 -mx-6 -mt-6 px-6 pt-6 pb-8 rounded-t-lg">
              <DialogTitle className="text-white text-xl mb-2">{selectedMeeting.title}</DialogTitle>
              <div className="flex items-center gap-2 text-white/90 text-sm">
                <Badge className="bg-white/20 text-white border-0">
                  {selectedMeeting.meetingType === 'video' ? <Video className="w-3 h-3 mr-1" /> : 
                   selectedMeeting.meetingType === 'phone' ? '📞' : <MapPin className="w-3 h-3 mr-1" />}
                  {selectedMeeting.meetingType}
                </Badge>
                <Badge className="bg-green-500/30 text-white border-0">Confirmed</Badge>
              </div>
            </div>

            <div className="space-y-4 pt-2">
              {/* Meeting Time */}
              <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-4 border border-green-200">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 bg-green-500 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Clock className="w-5 h-5 text-white" />
                  </div>
                  <div className="flex-1">
                    <p className="text-xs text-green-700 mb-1">Scheduled Time</p>
                    <p className="font-medium text-green-900">{selectedMeeting.confirmedDate || 'March 15, 2024'}</p>
                    <p className="text-sm text-green-800">{selectedMeeting.confirmedTime}</p>
                    {selectedMeeting.duration && (
                      <p className="text-xs text-green-600 mt-1">Duration: {selectedMeeting.duration}</p>
                    )}
                  </div>
                </div>
              </div>

              {/* Description */}
              {selectedMeeting.description && (
                <div className="bg-gray-50 rounded-xl p-4">
                  <div className="flex items-start gap-3">
                    <FileText className="w-4 h-4 text-gray-600 mt-0.5" />
                    <div className="flex-1">
                      <p className="text-xs text-gray-500 mb-1">Description</p>
                      <p className="text-sm text-gray-700">{selectedMeeting.description}</p>
                    </div>
                  </div>
                </div>
              )}

              {/* Location */}
              {selectedMeeting.location && (
                <div className="bg-blue-50 rounded-xl p-4 border border-blue-200">
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center flex-shrink-0">
                      <MapPin className="w-4 h-4 text-white" />
                    </div>
                    <div className="flex-1">
                      <p className="text-xs text-blue-700 mb-1">Location</p>
                      <p className="text-sm font-medium text-blue-900">{selectedMeeting.location}</p>
                    </div>
                  </div>
                </div>
              )}

              <Separator />

              {/* Participants */}
              <div>
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-medium text-gray-900 flex items-center gap-2">
                    <Users className="w-4 h-4" />
                    Participants ({participantDetails.length})
                  </h3>
                  <Badge variant="secondary" className="text-xs">
                    {selectedMeeting.responseCount}/{selectedMeeting.totalParticipants} responded
                  </Badge>
                </div>
                <div className="space-y-3">
                  {participantDetails.map((participant) => (
                    <div 
                      key={participant.email} 
                      className="flex items-center gap-3 p-3 rounded-lg bg-gray-50 hover:bg-gray-100 transition-colors"
                    >
                      <Avatar className="w-10 h-10 border-2 border-white shadow-sm">
                        <AvatarImage src={participant.avatar} alt={participant.name} />
                        <AvatarFallback className="text-sm">{participant.name.charAt(0)}</AvatarFallback>
                      </Avatar>
                      <div className="flex-1 min-w-0">
                        <h4 className="text-sm font-medium text-gray-900">{participant.name}</h4>
                        <p className="text-xs text-gray-500 truncate">{participant.email}</p>
                      </div>
                      {participant.hasResponded && (
                        <div className="flex items-center gap-1">
                          <CheckCircle className="w-4 h-4 text-green-500" />
                          <span className="text-xs text-gray-500">{participant.responseTime}</span>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <DialogFooter className="flex-col sm:flex-col gap-2 mt-4">
              <div className="grid grid-cols-2 gap-2 w-full">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={copyMeetingLink}
                  className="w-full"
                >
                  <Copy className="w-4 h-4 mr-2" />
                  Copy Link
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={shareMeetingDetails}
                  className="w-full"
                >
                  <Share2 className="w-4 h-4 mr-2" />
                  Share
                </Button>
              </div>
              {selectedMeeting.meetingType === 'video' && (
                <Button
                  size="sm"
                  className="w-full bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700"
                  onClick={() => {
                    setShowMeetingModal(false);
                    handleJoinMeeting(selectedMeeting.id);
                  }}
                >
                  <Video className="w-4 h-4 mr-2" />
                  Join Video Meeting
                </Button>
              )}
            </DialogFooter>
          </DialogContent>
        </Dialog>
      )}
    </div>
  );
}