import Navbar from "@/components/Navbar";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Settings, Trophy, MessageSquare, Gamepad2, Edit, Bell, LogOut } from "lucide-react";
import avatarIcon from "@/assets/avatar-icon.jpg";

const Profile = () => {
  const userStats = [
    { label: "Publications", value: "42", icon: MessageSquare, color: "text-primary" },
    { label: "Jeux joués", value: "127", icon: Gamepad2, color: "text-secondary" },
    { label: "Trophées", value: "18", icon: Trophy, color: "text-accent" },
  ];

  const recentPosts = [
    { id: 1, content: "Viens de terminer le niveau expert ! 🎮", likes: 32, time: "Il y a 3h" },
    { id: 2, content: "Qui veut jouer au quiz ce soir ? 🧠", likes: 18, time: "Hier" },
    { id: 3, content: "Nouveau record personnel ! 🏆", likes: 45, time: "Il y a 2 jours" },
  ];

  const achievements = [
    { name: "Premier pas", desc: "Crée ton premier post", icon: "🎯" },
    { name: "Gamer Pro", desc: "Joue à 50 jeux", icon: "🎮" },
    { name: "Social Star", desc: "100 likes reçus", icon: "⭐" },
    { name: "Marathonien", desc: "Connecté 30 jours d'affilée", icon: "🔥" },
  ];

  return (
    <div className="min-h-screen bg-background pb-24 md:pb-0">
      <Navbar />
      
      <div className="pt-24 px-4">
        <div className="container mx-auto max-w-6xl">
          {/* Profile Header */}
          <Card className="p-8 mb-8 bg-gradient-card shadow-card relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-hero blur-3xl opacity-20 rounded-full"></div>
            <div className="relative z-10 flex flex-col md:flex-row items-center gap-8">
              <div className="relative">
                <div className="w-32 h-32 rounded-3xl overflow-hidden border-4 border-primary shadow-glow">
                  <img src={avatarIcon} alt="Avatar" className="w-full h-full object-cover" />
                </div>
                <Button
                  size="icon"
                  variant="hero"
                  className="absolute -bottom-2 -right-2 rounded-full shadow-glow"
                >
                  <Edit className="w-4 h-4" />
                </Button>
              </div>

              <div className="flex-1 text-center md:text-left">
                <div className="flex flex-col md:flex-row items-center gap-3 mb-2">
                  <h1 className="text-3xl font-bold">UtilisateurPro</h1>
                  <Badge className="bg-gradient-primary text-primary-foreground">13-17 ans</Badge>
                </div>
                <p className="text-muted-foreground mb-4">
                  Passionné de jeux et de création de contenu ! 🎮✨
                </p>
                <div className="flex flex-wrap justify-center md:justify-start gap-4">
                  {userStats.map((stat, idx) => (
                    <div key={idx} className="flex items-center gap-2">
                      <stat.icon className={`w-5 h-5 ${stat.color}`} />
                      <span className="font-bold text-lg">{stat.value}</span>
                      <span className="text-muted-foreground">{stat.label}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex gap-2">
                <Button variant="outline" size="icon">
                  <Bell className="w-5 h-5" />
                </Button>
                <Button variant="outline" size="icon">
                  <Settings className="w-5 h-5" />
                </Button>
                <Button variant="outline" size="icon" className="text-destructive">
                  <LogOut className="w-5 h-5" />
                </Button>
              </div>
            </div>
          </Card>

          {/* Tabs Content */}
          <Tabs defaultValue="posts" className="w-full">
            <TabsList className="grid w-full grid-cols-3 mb-8">
              <TabsTrigger value="posts">Publications</TabsTrigger>
              <TabsTrigger value="games">Jeux</TabsTrigger>
              <TabsTrigger value="achievements">Trophées</TabsTrigger>
            </TabsList>

            <TabsContent value="posts" className="space-y-4">
              {recentPosts.map((post) => (
                <Card key={post.id} className="p-6 hover:shadow-glow transition-smooth">
                  <p className="text-foreground mb-4">{post.content}</p>
                  <div className="flex items-center justify-between text-sm text-muted-foreground">
                    <span>{post.likes} likes</span>
                    <span>{post.time}</span>
                  </div>
                </Card>
              ))}
            </TabsContent>

            <TabsContent value="games" className="space-y-4">
              <Card className="p-6 text-center">
                <Gamepad2 className="w-16 h-16 mx-auto mb-4 text-secondary" />
                <h3 className="text-xl font-bold mb-2">127 jeux joués</h3>
                <p className="text-muted-foreground mb-4">
                  Continue comme ça ! Tu es dans le top 10% des joueurs les plus actifs.
                </p>
                <Button variant="gaming" className="transition-bounce hover:scale-105">
                  Voir mon historique
                </Button>
              </Card>
            </TabsContent>

            <TabsContent value="achievements">
              <div className="grid md:grid-cols-2 gap-6">
                {achievements.map((achievement, idx) => (
                  <Card key={idx} className="p-6 hover:shadow-glow transition-smooth">
                    <div className="flex items-start gap-4">
                      <div className="w-16 h-16 bg-gradient-card rounded-2xl flex items-center justify-center text-3xl shadow-soft">
                        {achievement.icon}
                      </div>
                      <div className="flex-1">
                        <h3 className="text-xl font-bold mb-2">{achievement.name}</h3>
                        <p className="text-muted-foreground">{achievement.desc}</p>
                      </div>
                      <Badge className="bg-accent text-accent-foreground">✓</Badge>
                    </div>
                  </Card>
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
};

export default Profile;
