import Navbar from "@/components/Navbar";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Gamepad2, Trophy, Star, Play } from "lucide-react";

const Games = () => {
  const gameCategories = [
    {
      age: "6-12 ans",
      color: "bg-accent",
      games: [
        { name: "Quiz des Animaux", difficulty: "Facile", players: "1.2K", rating: 4.8 },
        { name: "Puzzle Magique", difficulty: "Facile", players: "980", rating: 4.7 },
        { name: "Calcul Rapide", difficulty: "Moyen", players: "1.5K", rating: 4.9 },
      ],
    },
    {
      age: "13-17 ans",
      color: "bg-primary",
      games: [
        { name: "Défi Logique", difficulty: "Moyen", players: "2.1K", rating: 4.6 },
        { name: "Course Rapide", difficulty: "Difficile", players: "1.8K", rating: 4.8 },
        { name: "Memory Challenge", difficulty: "Moyen", players: "1.3K", rating: 4.5 },
      ],
    },
    {
      age: "18+",
      color: "bg-secondary",
      games: [
        { name: "Stratégie Ultime", difficulty: "Difficile", players: "3.2K", rating: 4.9 },
        { name: "Quiz Culture", difficulty: "Difficile", players: "2.7K", rating: 4.7 },
        { name: "Compétition Pro", difficulty: "Expert", players: "1.9K", rating: 4.8 },
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-background pb-24 md:pb-0">
      <Navbar />
      
      <div className="pt-24 px-4">
        <div className="container mx-auto max-w-6xl">
          {/* Header */}
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-secondary rounded-full text-secondary-foreground text-sm font-medium shadow-glow mb-6">
              <Gamepad2 className="w-4 h-4" />
              Espace Jeux
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Découvre les <span className="bg-gradient-secondary bg-clip-text text-transparent">mini-jeux</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Des jeux adaptés à chaque tranche d'âge pour s'amuser et progresser
            </p>
          </div>

          {/* Leaderboard Preview */}
          <Card className="p-6 mb-12 bg-gradient-hero text-primary-foreground shadow-glow">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <Trophy className="w-12 h-12" />
                <div>
                  <h3 className="text-xl font-bold">Ton meilleur score</h3>
                  <p className="opacity-90">2,450 points cette semaine</p>
                </div>
              </div>
              <Button variant="secondary" className="transition-bounce hover:scale-105">
                Voir le classement
              </Button>
            </div>
          </Card>

          {/* Game Categories */}
          <div className="space-y-12">
            {gameCategories.map((category, idx) => (
              <div key={idx}>
                <div className="flex items-center gap-3 mb-6">
                  <Badge className={`${category.color} text-white px-4 py-2 text-base`}>
                    {category.age}
                  </Badge>
                  <h2 className="text-2xl font-bold">{category.age === "6-12 ans" ? "Jeux Éducatifs" : category.age === "13-17 ans" ? "Jeux de Logique" : "Jeux de Stratégie"}</h2>
                </div>

                <div className="grid md:grid-cols-3 gap-6">
                  {category.games.map((game, gameIdx) => (
                    <Card key={gameIdx} className="p-6 hover:shadow-glow transition-smooth bg-card group">
                      <div className="flex items-start justify-between mb-4">
                        <div className="w-16 h-16 bg-gradient-card rounded-xl flex items-center justify-center shadow-soft">
                          <Gamepad2 className="w-8 h-8 text-primary" />
                        </div>
                        <Badge variant="outline" className="font-medium">
                          {game.difficulty}
                        </Badge>
                      </div>

                      <h3 className="text-xl font-bold mb-3">{game.name}</h3>

                      <div className="flex items-center gap-4 mb-4 text-sm text-muted-foreground">
                        <div className="flex items-center gap-1">
                          <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                          <span>{game.rating}</span>
                        </div>
                        <div>{game.players} joueurs</div>
                      </div>

                      <Button 
                        variant="hero" 
                        className="w-full transition-bounce group-hover:scale-105"
                      >
                        <Play className="w-4 h-4 mr-2" />
                        Jouer maintenant
                      </Button>
                    </Card>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Games;
