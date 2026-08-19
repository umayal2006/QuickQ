import { useState } from "react";
import { AdminLayout } from "@/components/AdminLayout";
import { DataTable } from "@/components/DataTable";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { helpDeskTickets, HelpDeskTicket } from "@/data/mockData";
import { Send, MessageSquare, Phone, User } from "lucide-react";
import { toast } from "sonner";

const HelpDesk = () => {
  const [selectedTicket, setSelectedTicket] = useState<HelpDeskTicket | null>(null);
  const [replyText, setReplyText] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleOpenReply = (ticket: HelpDeskTicket) => {
    setSelectedTicket(ticket);
    setReplyText("");
    setIsModalOpen(true);
  };

  const handleSendReply = () => {
    if (!replyText.trim()) {
      toast.error("Please enter a reply message");
      return;
    }
    toast.success(`Reply sent to ${selectedTicket?.userName}`);
    setIsModalOpen(false);
    setReplyText("");
    setSelectedTicket(null);
  };

  const columns = [
    {
      key: "id",
      header: "S. No",
      render: (_: HelpDeskTicket, index: number) => index + 1,
    },
    {
      key: "userName",
      header: "User Name",
      render: (item: HelpDeskTicket) => (
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
            <User className="w-4 h-4 text-primary" />
          </div>
          <span className="font-medium">{item.userName}</span>
        </div>
      ),
    },
    {
      key: "userNumber",
      header: "User Number",
      render: (item: HelpDeskTicket) => (
        <div className="flex items-center gap-2 text-muted-foreground">
          <Phone className="w-4 h-4" />
          {item.userNumber}
        </div>
      ),
    },
    {
      key: "review",
      header: "Review",
      render: (item: HelpDeskTicket) => (
        <div className="max-w-md">
          <p className="text-sm text-foreground line-clamp-2">{item.review}</p>
        </div>
      ),
    },
    {
      key: "action",
      header: "Action",
      render: (item: HelpDeskTicket) => (
        <Button 
          size="sm" 
          onClick={() => handleOpenReply(item)}
          className="gap-2"
        >
          <Send className="w-4 h-4" />
          Send Reply
        </Button>
      ),
    },
  ];

  return (
    <AdminLayout title="Help Desk">
      <div className="space-y-6">
        {/* Header */}
        <div className="module-header">
          <div>
            <h1 className="module-title">Help Desk</h1>
            <p className="text-muted-foreground">Manage user support tickets and respond to reviews</p>
          </div>
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-2 px-4 py-2 rounded-lg bg-info/10">
              <MessageSquare className="w-5 h-5 text-info" />
              <span className="font-semibold text-info">{helpDeskTickets.length} Open Tickets</span>
            </div>
          </div>
        </div>

        {/* Tickets Table */}
        <DataTable 
          data={helpDeskTickets} 
          columns={columns}
          emptyMessage="No support tickets at this time"
        />
      </div>

      {/* Reply Modal */}
      <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
        <DialogContent className="sm:max-w-lg">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <MessageSquare className="w-5 h-5 text-accent" />
              Send Reply
            </DialogTitle>
          </DialogHeader>
          
          {selectedTicket && (
            <div className="space-y-4">
              {/* User Info */}
              <div className="p-4 rounded-lg bg-muted/50 space-y-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center">
                    <span className="text-primary-foreground font-medium text-sm">
                      {selectedTicket.userName.split(" ").map(n => n[0]).join("")}
                    </span>
                  </div>
                  <div>
                    <p className="font-medium text-foreground">{selectedTicket.userName}</p>
                    <p className="text-sm text-muted-foreground">{selectedTicket.userNumber}</p>
                  </div>
                </div>
                
                <div>
                  <p className="text-xs text-muted-foreground uppercase font-medium mb-1">Review</p>
                  <p className="text-sm text-foreground bg-card p-3 rounded-md border border-border">
                    {selectedTicket.review}
                  </p>
                </div>
              </div>

              {/* Reply Text Area */}
              <div>
                <label className="text-sm font-medium text-foreground mb-2 block">
                  Your Reply
                </label>
                <Textarea
                  value={replyText}
                  onChange={(e) => setReplyText(e.target.value)}
                  placeholder="Type your response here..."
                  rows={4}
                  className="resize-none"
                />
              </div>
            </div>
          )}

          <DialogFooter>
            <Button variant="outline" onClick={() => setIsModalOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleSendReply} className="gap-2">
              <Send className="w-4 h-4" />
              Send Reply
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </AdminLayout>
  );
};

export default HelpDesk;
