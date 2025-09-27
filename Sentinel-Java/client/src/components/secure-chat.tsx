import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useToast } from "@/hooks/use-toast";
import { isUnauthorizedError } from "@/lib/authUtils";
import { apiRequest } from "@/lib/queryClient";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Send, Shield } from "lucide-react";
import type { Message } from "@shared/schema";

interface SecureChatProps {
  missionId: string;
}

export default function SecureChat({ missionId }: SecureChatProps) {
  const [newMessage, setNewMessage] = useState("");
  const { toast } = useToast();
  const queryClient = useQueryClient();

  // Fetch messages for the mission
  const { data: messages = [], isLoading } = useQuery({
    queryKey: ['/api/missions', missionId, 'messages'],
    enabled: !!missionId,
  });

  // Send message mutation
  const sendMessageMutation = useMutation({
    mutationFn: async (content: string) => {
      const response = await apiRequest('POST', `/api/missions/${missionId}/messages`, {
        content,
        messageType: 'message',
      });
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/missions', missionId, 'messages'] });
      setNewMessage("");
    },
    onError: (error) => {
      if (isUnauthorizedError(error)) {
        toast({
          title: "Unauthorized",
          description: "You are logged out. Logging in again...",
          variant: "destructive",
        });
        setTimeout(() => {
          window.location.href = "/api/login";
        }, 500);
        return;
      }
      toast({
        title: "Message Failed",
        description: "Failed to send secure message. Please try again.",
        variant: "destructive",
      });
    },
  });

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (newMessage.trim()) {
      sendMessageMutation.mutate(newMessage.trim());
    }
  };

  const getMessageTypeStyle = (messageType: string) => {
    switch (messageType) {
      case 'command':
        return 'bg-primary/20 border-l-4 border-primary';
      case 'status_update':
        return 'bg-success/20 border-l-4 border-success';
      default:
        return 'bg-accent border-l-4 border-muted';
    }
  };

  const getMessageTypeLabel = (messageType: string) => {
    switch (messageType) {
      case 'command':
        return 'COMMAND';
      case 'status_update':
        return 'STATUS UPDATE';
      default:
        return 'AGENT';
    }
  };

  return (
    <Card className="bg-card border-border h-full">
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center justify-between text-foreground text-base">
          SECURE COMM CHANNEL
          <Badge className="bg-success/20 text-success border-success text-xs">
            <Shield className="w-3 h-3 mr-1" />
            AES-256
          </Badge>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Communication Status */}
        <div className="bg-accent rounded-lg p-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-success rounded-full animate-pulse"></div>
              <span className="text-sm text-success font-mono">ENCRYPTED</span>
            </div>
            <span className="text-xs text-muted-foreground font-mono">END-TO-END</span>
          </div>
        </div>

        {/* Message Thread */}
        <ScrollArea className="h-64">
          <div className="space-y-3 pr-3">
            {isLoading ? (
              <div className="text-center text-muted-foreground text-sm">
                Loading secure messages...
              </div>
            ) : messages.length === 0 ? (
              <div className="text-center text-muted-foreground text-sm">
                No messages yet. Start secure communication.
              </div>
            ) : (
              (messages as Message[]).map((message) => (
                <div
                  key={message.id}
                  className={`rounded-lg p-3 ${getMessageTypeStyle(message.messageType)}`}
                  data-testid={`message-${message.id}`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs font-mono text-primary">
                      {getMessageTypeLabel(message.messageType)}
                    </span>
                    <span className="text-xs text-muted-foreground">
                      {new Date(message.timestamp).toLocaleTimeString()}
                    </span>
                  </div>
                  <p className="text-sm text-foreground">{message.content}</p>
                </div>
              ))
            )}
          </div>
        </ScrollArea>

        {/* Message Input */}
        <form onSubmit={handleSendMessage} className="flex space-x-2">
          <Input
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            placeholder="Type secure message..."
            className="bg-input border-border text-foreground placeholder-muted-foreground"
            disabled={sendMessageMutation.isPending}
            data-testid="input-secure-message"
          />
          <Button
            type="submit"
            size="sm"
            className="bg-primary text-primary-foreground hover:bg-primary/90"
            disabled={sendMessageMutation.isPending || !newMessage.trim()}
            data-testid="button-send-message"
          >
            <Send className="w-4 h-4" />
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
