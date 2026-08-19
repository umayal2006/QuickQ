import { useEffect, useState } from "react";
import { AdminLayout } from "@/components/AdminLayout";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { MessageCircle, Send, User, Phone } from "lucide-react";
import { api } from "@/lib/api";

const HelpDesk = () => {
  const [helpDeskTickets, setHelpDeskTickets] = useState<
    { id: number; userName: string; userNumber: string; review: string }[]
  >([]);

  useEffect(() => {
    api.helpDeskTickets().then(setHelpDeskTickets);
  }, []);
  const helpDeskTicketsCount = helpDeskTickets.length;
  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold text-foreground">Help Desk</h2>
            <p className="text-sm text-muted-foreground mt-1">
              Manage user support tickets and respond to reviews
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant="secondary"
              className="bg-info/15 text-info hover:bg-info/25 border-0 rounded-full gap-2"
            >
              <MessageCircle className="w-4 h-4" />
              {helpDeskTicketsCount} Open Tickets
            </Button>
          </div>
        </div>

        <div className="admin-card border border-border rounded-xl overflow-hidden p-0">
          <Table>
            <TableHeader>
              <TableRow className="border-border hover:bg-transparent">
                <TableHead>S. NO</TableHead>
                <TableHead>USER NAME</TableHead>
                <TableHead>USER NUMBER</TableHead>
                <TableHead>REVIEW</TableHead>
                <TableHead className="text-right">ACTION</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {helpDeskTickets.map((ticket) => (
                <TableRow key={ticket.id} className="border-border">
                  <TableCell className="font-medium text-foreground">{ticket.id}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center">
                        <User className="w-4 h-4 text-muted-foreground" />
                      </div>
                      <span className="text-foreground">{ticket.userName}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <Phone className="w-4 h-4 text-muted-foreground" />
                      <span className="text-foreground">{ticket.userNumber}</span>
                    </div>
                  </TableCell>
                  <TableCell className="text-muted-foreground max-w-md">
                    {ticket.review}
                  </TableCell>
                  <TableCell className="text-right">
                    <Button
                      variant="secondary"
                      size="sm"
                      className="rounded-lg gap-2 bg-muted hover:bg-muted/80 text-foreground"
                      onClick={() => {}}
                    >
                      <Send className="w-4 h-4" />
                      Send Reply
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </div>
    </AdminLayout>
  );
};

export default HelpDesk;
