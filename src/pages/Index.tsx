import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import Navbar from "@/components/Navbar";
import { Gamepad2, Users, Smile, Sparkles, MessageCircle, Trophy } from "lucide-react";
import heroImage from "@/assets/hero-playcast.jpg";
import gamesIcon from "@/assets/games-icon.jpg";
import avatarIcon from "@/assets/avatar-icon.jpg";
import socialIcon from "@/assets/social-icon.jpg";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-hero opacity-10"></div>
        <div className="container mx-auto max-w-6xl relative z-10">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-primary rounded-full text-primary-foreground text-sm font-medium shadow-glow">
                <Sparkles className="w-4 h-4" />
                Nouvelle plateforme sociale
              </div>
              <h1 className="text-5xl md:text-6xl font-bold leading-tight">
                Bienvenue sur{" "}
                <span className="bg-gradient-hero bg-clip-text text-transparent">
                  PlayCast
                </span>
              </h1>
              <p className="text-xl text-muted-foreground leading-relaxed">
                Partage ton contenu, joue à des mini-jeux adaptés à ton âge, crée ton avatar unique et connecte-toi avec une communauté vibrante !
              </p>
              <div className="flex flex-wrap gap-4">
                <Button variant="hero" size="lg" asChild className="transition-bounce hover:scale-105">
                  <Link to="/auth">Commencer l'aventure</Link>
                </Button>
                <Button variant="outline" size="lg" asChild className="transition-bounce hover:scale-105">
                  <Link to="/feed">Découvrir le feed</Link>
                </Button>
              </div>
              <div className="flex items-center gap-8 pt-4">
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary">10K+</div>
                  <div className="text-sm text-muted-foreground">Utilisateurs</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-secondary">50+</div>
                  <div className="text-sm text-muted-foreground">Mini-jeux</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-accent">100K+</div>
                  <div className="text-sm text-muted-foreground">Publications</div>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-hero blur-3xl opacity-20 rounded-full"></div>
              <img
                src={heroImage}
                alt="PlayCast community"
                className="relative rounded-3xl shadow-card w-full h-auto object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 bg-gradient-card">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Une expérience <span className="bg-gradient-primary bg-clip-text text-transparent">complète</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Tout ce dont tu as besoin pour t'exprimer, jouer et connecter avec d'autres passionnés
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="p-8 bg-card hover:shadow-glow transition-smooth border-2 border-transparent hover:border-primary">
              <div className="w-20 h-20 mb-6 rounded-2xl overflow-hidden shadow-soft">
                <img src={socialIcon} alt="Social" className="w-full h-full object-cover" />
              </div>
              <h3 className="text-2xl font-bold mb-4 flex items-center gap-2">
                <MessageCircle className="w-6 h-6 text-primary" />
                Feed Social
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                Publie du texte, des images et des vidéos. Like, commente et partage le contenu de la communauté.
              </p>
            </Card>

            <Card className="p-8 bg-card hover:shadow-glow transition-smooth border-2 border-transparent hover:border-secondary">
              <div className="w-20 h-20 mb-6 rounded-2xl overflow-hidden shadow-soft">
                <img src={gamesIcon} alt="Games" className="w-full h-full object-cover" />
              </div>
              <h3 className="text-2xl font-bold mb-4 flex items-center gap-2">
                <Gamepad2 className="w-6 h-6 text-secondary" />
                Mini-jeux
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                Jeux adaptés à ton âge : éducatifs pour les 6-12 ans, logique pour les ados, stratégie pour les 18+.
              </p>
            </Card>

            <Card className="p-8 bg-card hover:shadow-glow transition-smooth border-2 border-transparent hover:border-accent">
              <div className="w-20 h-20 mb-6 rounded-2xl overflow-hidden shadow-soft">
                <img src={avatarIcon} alt="Avatar" className="w-full h-full object-cover" />
              </div>
              <h3 className="text-2xl font-bold mb-4 flex items-center gap-2">
                <Smile className="w-6 h-6 text-accent" />
                Avatars uniques
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                Crée et personnalise ton avatar avec des milliers de combinaisons de styles, couleurs et accessoires.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-4xl">
          <Card className="p-12 bg-gradient-hero text-primary-foreground text-center shadow-glow relative overflow-hidden">
            <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS13aWR0aD0iMSIgb3BhY2l0eT0iMC4xIi8+PC9wYXR0ZXJuPjwvZGVmcz48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSJ1cmwoI2dyaWQpIi8+PC9zdmc+')] opacity-20"></div>
            <div className="relative z-10">
              <Trophy className="w-16 h-16 mx-auto mb-6" />
              <h2 className="text-4xl md:text-5xl font-bold mb-4">
                Prêt à rejoindre PlayCast ?
              </h2>
              <p className="text-xl mb-8 opacity-90">
                Crée ton compte gratuitement et commence à partager, jouer et connecter dès maintenant !
              </p>
              <Button
                variant="secondary"
                size="lg"
                asChild
                className="transition-bounce hover:scale-110 shadow-card"
              >
                <Link to="/auth">Créer mon compte gratuitement</Link>
              </Button>
            </div>
          </Card>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 bg-muted/30 border-t border-border">
        <div className="container mx-auto max-w-6xl">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-gradient-hero rounded-xl flex items-center justify-center font-bold text-primary-foreground">
                PC
              </div>
              <span className="text-xl font-bold">PlayCast</span>
            </div>
            <p className="text-muted-foreground text-center">
              © 2025 PlayCast. Plateforme sociale et ludique pour tous les âges.
            </p>
            <div className="flex gap-4">
              <Button variant="ghost" asChild>
                <Link to="/feed">Feed</Link>
              </Button>
              <Button variant="ghost" asChild>
                <Link to="/games">Jeux</Link>
              </Button>
              <Button variant="ghost" asChild>
                <Link to="/profile">Profil</Link>
              </Button>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
