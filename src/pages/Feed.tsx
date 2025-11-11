import { useState } from "react";
import Navbar from "@/components/Navbar";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Heart, MessageCircle, Share2, Send, Image, Video } from "lucide-react";

const Feed = () => {
  const [postContent, setPostContent] = useState("");

  // Mock data
  const posts = [
    {
      id: 1,
      author: "Sophie",
      avatar: "S",
      time: "Il y a 2h",
      content: "Viens de finir le dernier niveau du jeu de puzzle ! C'était trop difficile mais trop cool 🎮✨",
      likes: 24,
      comments: 5,
      shares: 2,
    },
    {
      id: 2,
      author: "Alex",
      avatar: "A",
      time: "Il y a 5h",
      content: "Mon nouveau record au jeu de rapidité : 2500 points ! Qui veut me challenger ? 🏆",
      likes: 42,
      comments: 12,
      shares: 8,
    },
    {
      id: 3,
      author: "Luna",
      avatar: "L",
      time: "Il y a 1 jour",
      content: "J'adore la nouvelle fonction d'avatar ! Regardez ce que j'ai créé 😍",
      likes: 67,
      comments: 18,
      shares: 15,
    },
  ];

  return (
    <div className="min-h-screen bg-background pb-24 md:pb-0">
      <Navbar />
      
      <div className="pt-24 px-4">
        <div className="container mx-auto max-w-3xl">
          {/* Create Post Card */}
          <Card className="p-6 mb-8 bg-gradient-card shadow-card border-2 border-primary/10">
            <div className="flex items-start gap-4">
              <Avatar className="w-12 h-12 border-2 border-primary shadow-soft">
                <AvatarFallback className="bg-gradient-primary text-primary-foreground font-bold">U</AvatarFallback>
              </Avatar>
              <div className="flex-1 space-y-4">
                <Textarea
                  placeholder="Partage quelque chose avec la communauté..."
                  value={postContent}
                  onChange={(e) => setPostContent(e.target.value)}
                  className="min-h-[100px] resize-none transition-smooth focus:shadow-soft"
                />
                <div className="flex items-center justify-between">
                  <div className="flex gap-2">
                    <Button variant="ghost" size="sm" className="text-accent hover:text-accent">
                      <Image className="w-5 h-5" />
                    </Button>
                    <Button variant="ghost" size="sm" className="text-secondary hover:text-secondary">
                      <Video className="w-5 h-5" />
                    </Button>
                  </div>
                  <Button variant="hero" size="sm" className="transition-bounce hover:scale-105">
                    <Send className="w-4 h-4 mr-2" />
                    Publier
                  </Button>
                </div>
              </div>
            </div>
          </Card>

          {/* Posts Feed */}
          <div className="space-y-6">
            {posts.map((post) => (
              <Card key={post.id} className="p-6 hover:shadow-glow transition-smooth bg-card">
                <div className="flex items-start gap-4 mb-4">
                  <Avatar className="w-12 h-12 border-2 border-primary/50">
                    <AvatarFallback className="bg-gradient-primary text-primary-foreground font-bold">
                      {post.avatar}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="font-bold text-foreground">{post.author}</h3>
                        <p className="text-sm text-muted-foreground">{post.time}</p>
                      </div>
                    </div>
                  </div>
                </div>

                <p className="text-foreground mb-4 leading-relaxed">{post.content}</p>

                <div className="flex items-center gap-6 pt-4 border-t border-border">
                  <button className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-smooth group">
                    <Heart className="w-5 h-5 group-hover:fill-current" />
                    <span className="font-medium">{post.likes}</span>
                  </button>
                  <button className="flex items-center gap-2 text-muted-foreground hover:text-accent transition-smooth">
                    <MessageCircle className="w-5 h-5" />
                    <span className="font-medium">{post.comments}</span>
                  </button>
                  <button className="flex items-center gap-2 text-muted-foreground hover:text-secondary transition-smooth">
                    <Share2 className="w-5 h-5" />
                    <span className="font-medium">{post.shares}</span>
                  </button>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Feed;
