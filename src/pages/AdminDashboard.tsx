import { useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import { Navigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { LogOut, Users, CalendarDays, Heart, Award, Calendar, MessageSquare, MailIcon, Store, BookOpen, Ticket, Crown, Settings } from "lucide-react";
import logo from "@/assets/logo.png";
import { AdminRegistrations } from "@/components/admin/AdminRegistrations";
import { AdminSponsors } from "@/components/admin/AdminSponsors";
import { AdminBoardMembers } from "@/components/admin/AdminBoardMembers";
import { AdminDonations } from "@/components/admin/AdminDonations";
import { AdminEvents } from "@/components/admin/AdminEvents";
import { AdminContacts } from "@/components/admin/AdminContacts";
import { AdminSubscribers } from "@/components/admin/AdminSubscribers";
import { AdminVendorBooths } from "@/components/admin/AdminVendorBooths";
import { AdminProgramAds } from "@/components/admin/AdminProgramAds";
import { AdminConferenceTickets } from "@/components/admin/AdminConferenceTickets";
import { AdminPageantApplications } from "@/components/admin/AdminPageantApplications";
import { AdminAttendees } from "@/components/admin/AdminAttendees";
import { AdminPricingSettings } from "@/components/admin/AdminPricingSettings";
import { AdminPrincessItinerary } from "@/components/admin/AdminPrincessItinerary";

const AdminDashboard = () => {
  const { user, isAdmin, loading, signOut } = useAuth();

  if (loading) return <div className="min-h-screen flex items-center justify-center"><p>Loading...</p></div>;
  if (!user) return <Navigate to="/admin/login" />;
  if (!isAdmin) return (
    <div className="min-h-screen flex items-center justify-center bg-background">
      <div className="text-center">
        <h1 className="font-heading text-2xl font-bold text-foreground mb-2">Access Denied</h1>
        <p className="text-muted-foreground font-body mb-4">You don't have admin privileges.</p>
        <Button variant="outline" onClick={signOut}>Sign Out</Button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-background">
      <header className="bg-card border-b border-border shadow-soft sticky top-0 z-50">
        <div className="container mx-auto px-4 flex items-center justify-between h-16">
          <div className="flex items-center gap-3">
            <img src={logo} alt="Logo" className="h-10 w-auto" />
            <h1 className="font-heading font-bold text-foreground text-lg">Admin Dashboard</h1>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-sm text-muted-foreground font-body">{user.email}</span>
            <Button variant="outline" size="sm" onClick={signOut}>
              <LogOut className="w-4 h-4 mr-1" /> Sign Out
            </Button>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <Tabs defaultValue="vendor-booths">
          <TabsList className="mb-6 flex-wrap">
            <TabsTrigger value="vendor-booths"><Store className="w-4 h-4 mr-1" />Vendor Booths</TabsTrigger>
            <TabsTrigger value="program-ads"><BookOpen className="w-4 h-4 mr-1" />Program Ads</TabsTrigger>
            <TabsTrigger value="tickets"><Ticket className="w-4 h-4 mr-1" />Tickets</TabsTrigger>
            <TabsTrigger value="attendees"><Users className="w-4 h-4 mr-1" />Attendees</TabsTrigger>
            <TabsTrigger value="pageant"><Crown className="w-4 h-4 mr-1" />Pageant</TabsTrigger>
            <TabsTrigger value="registrations"><CalendarDays className="w-4 h-4 mr-1" />All Registrations</TabsTrigger>
            <TabsTrigger value="sponsors"><Award className="w-4 h-4 mr-1" />Sponsors</TabsTrigger>
            <TabsTrigger value="board"><Users className="w-4 h-4 mr-1" />Board</TabsTrigger>
            <TabsTrigger value="donations"><Heart className="w-4 h-4 mr-1" />Donations</TabsTrigger>
            <TabsTrigger value="events"><Calendar className="w-4 h-4 mr-1" />Events</TabsTrigger>
            <TabsTrigger value="contacts"><MessageSquare className="w-4 h-4 mr-1" />Contacts</TabsTrigger>
            <TabsTrigger value="subscribers"><MailIcon className="w-4 h-4 mr-1" />Subscribers</TabsTrigger>
            <TabsTrigger value="princess-itinerary"><Crown className="w-4 h-4 mr-1" />Princess Itinerary</TabsTrigger>
            <TabsTrigger value="settings"><Settings className="w-4 h-4 mr-1" />Settings</TabsTrigger>
          </TabsList>
          <TabsContent value="vendor-booths"><AdminVendorBooths /></TabsContent>
          <TabsContent value="program-ads"><AdminProgramAds /></TabsContent>
          <TabsContent value="tickets"><AdminConferenceTickets /></TabsContent>
          <TabsContent value="attendees"><AdminAttendees /></TabsContent>
          <TabsContent value="pageant"><AdminPageantApplications /></TabsContent>
          <TabsContent value="registrations"><AdminRegistrations /></TabsContent>
          <TabsContent value="sponsors"><AdminSponsors /></TabsContent>
          <TabsContent value="board"><AdminBoardMembers /></TabsContent>
          <TabsContent value="donations"><AdminDonations /></TabsContent>
          <TabsContent value="events"><AdminEvents /></TabsContent>
          <TabsContent value="contacts"><AdminContacts /></TabsContent>
          <TabsContent value="subscribers"><AdminSubscribers /></TabsContent>
          <TabsContent value="princess-itinerary"><AdminPrincessItinerary /></TabsContent>
          <TabsContent value="settings"><AdminPricingSettings /></TabsContent>
        </Tabs>
      </main>
    </div>
  );
};

export default AdminDashboard;
