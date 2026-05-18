import { useState, useEffect, useRef } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { motion } from "framer-motion";
import { Send, Bot, User, Loader2 } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { 
  useCreateOpenaiConversation, 
  useListOpenaiMessages,
  getListOpenaiMessagesQueryKey 
} from "@workspace/api-client-react";

export function Chat() {
  const queryClient = useQueryClient();
  const createConversation = useCreateOpenaiConversation();
  const [conversationId, setConversationId] = useState<number | null>(null);
  
  const [input, setInput] = useState("");
  const [isStreaming, setIsStreaming] = useState(false);
  const [streamingContent, setStreamingContent] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);

  // Initialize conversation on mount
  useEffect(() => {
    let mounted = true;
    createConversation.mutate(
      { data: { title: "Recruiter Chat" } },
      {
        onSuccess: (data) => {
          if (mounted) setConversationId(data.id);
        }
      }
    );
    return () => { mounted = false; };
  }, []);

  const { data: messages = [] } = useListOpenaiMessages(conversationId!, {
    query: {
      enabled: !!conversationId,
      queryKey: getListOpenaiMessagesQueryKey(conversationId!),
      refetchInterval: isStreaming ? false : 3000 // poll less aggressively if we handle updates locally, but we need streaming
    }
  });

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || !conversationId || isStreaming) return;

    const userMessage = input.trim();
    setInput("");
    setIsStreaming(true);
    setStreamingContent("");

    try {
      const response = await fetch(`/api/openai/conversations/${conversationId}/messages`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ content: userMessage })
      });

      if (!response.body) throw new Error("No response body");

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let accumulated = "";

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        const chunk = decoder.decode(value);
        const lines = chunk.split('\n');
        
        for (const line of lines) {
          if (line.startsWith('data: ') && line !== 'data: [DONE]') {
            try {
              const data = JSON.parse(line.slice(6));
              if (data.content) {
                accumulated += data.content;
                setStreamingContent(accumulated);
                scrollToBottom();
              }
            } catch (e) {
              // Ignore parse errors on partial chunks
            }
          }
        }
      }
    } catch (error) {
      console.error("Chat error:", error);
    } finally {
      setIsStreaming(false);
      queryClient.invalidateQueries({ queryKey: getListOpenaiMessagesQueryKey(conversationId) });
    }
  };

  const scrollToBottom = () => {
    if (scrollRef.current) {
      const scrollContainer = scrollRef.current.querySelector('[data-radix-scroll-area-viewport]');
      if (scrollContainer) {
        scrollContainer.scrollTop = scrollContainer.scrollHeight;
      }
    }
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, streamingContent]);

  return (
    <div className="flex-1 flex flex-col max-w-4xl mx-auto w-full p-4 h-[calc(100vh-8rem)]">
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex-1 flex flex-col bg-card rounded-2xl border shadow-sm overflow-hidden"
      >
        <div className="p-4 border-b bg-muted/30 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-primary/10 p-2 rounded-full text-primary">
              <Bot size={20} />
            </div>
            <div>
              <h2 className="font-semibold">Adam's AI Twin</h2>
              <p className="text-xs text-muted-foreground">Ask me anything about my experience or skills.</p>
            </div>
          </div>
          <div className="text-xs bg-secondary px-2 py-1 rounded-md text-secondary-foreground border">
            AI Assistant
          </div>
        </div>

        <ScrollArea ref={scrollRef} className="flex-1 p-4">
          <div className="space-y-6 max-w-3xl mx-auto pb-4">
            {messages.length === 0 && !isStreaming && (
              <div className="text-center text-muted-foreground my-12">
                <p className="text-sm">Start a conversation. Try asking:</p>
                <div className="flex flex-wrap gap-2 justify-center mt-4">
                  <Button variant="outline" size="sm" onClick={() => setInput("What did you do at the hotel Adagio?")}>What did you do at the hotel Adagio?</Button>
                  <Button variant="outline" size="sm" onClick={() => setInput("Tell me about your Python skills.")}>Tell me about your Python skills.</Button>
                </div>
              </div>
            )}
            
            {messages.map((msg) => (
              <div 
                key={msg.id} 
                className={`flex gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}
              >
                <div className={`shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${msg.role === 'user' ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'}`}>
                  {msg.role === 'user' ? <User size={16} /> : <Bot size={16} />}
                </div>
                <div className={`px-4 py-3 rounded-2xl max-w-[85%] text-sm ${
                  msg.role === 'user' 
                    ? 'bg-primary text-primary-foreground rounded-tr-sm' 
                    : 'bg-muted text-foreground rounded-tl-sm'
                }`}>
                  {msg.content}
                </div>
              </div>
            ))}

            {isStreaming && (
              <div className="flex gap-3">
                <div className="shrink-0 w-8 h-8 rounded-full bg-muted text-muted-foreground flex items-center justify-center">
                  <Bot size={16} />
                </div>
                <div className="px-4 py-3 rounded-2xl max-w-[85%] text-sm bg-muted text-foreground rounded-tl-sm">
                  {streamingContent || <span className="flex items-center gap-1"><Loader2 className="h-3 w-3 animate-spin" /> Thinking...</span>}
                </div>
              </div>
            )}
          </div>
        </ScrollArea>

        <div className="p-4 bg-background border-t">
          <form onSubmit={handleSend} className="flex gap-2 max-w-3xl mx-auto">
            <Input 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Message Adam's AI..."
              className="flex-1 bg-muted/50 border-muted-foreground/20 focus-visible:ring-primary/30 rounded-full px-4"
              disabled={isStreaming || !conversationId}
            />
            <Button 
              type="submit" 
              size="icon" 
              disabled={!input.trim() || isStreaming || !conversationId}
              className="rounded-full shrink-0"
            >
              <Send size={18} />
            </Button>
          </form>
        </div>
      </motion.div>
    </div>
  );
}
