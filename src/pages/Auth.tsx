import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ArrowLeft, Mail, Lock, User, Calendar } from "lucide-react";

const Auth = () => {
  const [age, setAge] = useState<string>("");

  return (
    <div className="min-h-screen bg-gradient-hero flex items-center justify-center px-4 py-12 relative overflow-hidden">
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS13aWR0aD0iMSIgb3BhY2l0eT0iMC4xIi8+PC9wYXR0ZXJuPjwvZGVmcz48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSJ1cmwoI2dyaWQpIi8+PC9zdmc+')] opacity-20"></div>
      
      <div className="w-full max-w-md relative z-10">
        <Link to="/" className="inline-flex items-center gap-2 text-white mb-8 hover:opacity-80 transition-smooth">
          <ArrowLeft className="w-5 h-5" />
          <span className="font-medium">Retour à l'accueil</span>
        </Link>

        <Card className="p-8 bg-card/95 backdrop-blur-lg shadow-glow border-2 border-primary/20">
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-gradient-primary rounded-2xl flex items-center justify-center font-bold text-primary-foreground mx-auto mb-4 shadow-glow">
              PC
            </div>
            <h1 className="text-3xl font-bold mb-2">Rejoins PlayCast</h1>
            <p className="text-muted-foreground">Commence ton aventure dès maintenant</p>
          </div>

          <Tabs defaultValue="signup" className="w-full">
            <TabsList className="grid w-full grid-cols-2 mb-6">
              <TabsTrigger value="signup">S'inscrire</TabsTrigger>
              <TabsTrigger value="login">Se connecter</TabsTrigger>
            </TabsList>

            <TabsContent value="signup" className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="signup-username" className="flex items-center gap-2">
                  <User className="w-4 h-4" />
                  Nom d'utilisateur
                </Label>
                <Input
                  id="signup-username"
                  type="text"
                  placeholder="ChoisisTonPseudo"
                  className="transition-smooth focus:shadow-soft"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="signup-email" className="flex items-center gap-2">
                  <Mail className="w-4 h-4" />
                  Email
                </Label>
                <Input
                  id="signup-email"
                  type="email"
                  placeholder="ton@email.com"
                  className="transition-smooth focus:shadow-soft"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="signup-age" className="flex items-center gap-2">
                  <Calendar className="w-4 h-4" />
                  Ton âge
                </Label>
                <Select value={age} onValueChange={setAge}>
                  <SelectTrigger id="signup-age" className="transition-smooth focus:shadow-soft">
                    <SelectValue placeholder="Sélectionne ton âge" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="6-12">6-12 ans</SelectItem>
                    <SelectItem value="13-17">13-17 ans</SelectItem>
                    <SelectItem value="18+">18 ans et plus</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="signup-password" className="flex items-center gap-2">
                  <Lock className="w-4 h-4" />
                  Mot de passe
                </Label>
                <Input
                  id="signup-password"
                  type="password"
                  placeholder="••••••••"
                  className="transition-smooth focus:shadow-soft"
                />
              </div>

              <Button variant="hero" className="w-full transition-bounce hover:scale-105" size="lg">
                Créer mon compte
              </Button>

              <p className="text-xs text-muted-foreground text-center">
                En t'inscrivant, tu acceptes nos conditions d'utilisation
              </p>
            </TabsContent>

            <TabsContent value="login" className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="login-email" className="flex items-center gap-2">
                  <Mail className="w-4 h-4" />
                  Email
                </Label>
                <Input
                  id="login-email"
                  type="email"
                  placeholder="ton@email.com"
                  className="transition-smooth focus:shadow-soft"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="login-password" className="flex items-center gap-2">
                  <Lock className="w-4 h-4" />
                  Mot de passe
                </Label>
                <Input
                  id="login-password"
                  type="password"
                  placeholder="••••••••"
                  className="transition-smooth focus:shadow-soft"
                />
              </div>

              <div className="flex items-center justify-between text-sm">
                <label className="flex items-center gap-2">
                  <input type="checkbox" className="rounded border-border" />
                  <span className="text-muted-foreground">Se souvenir</span>
                </label>
                <a href="#" className="text-primary hover:underline">
                  Mot de passe oublié ?
                </a>
              </div>

              <Button variant="hero" className="w-full transition-bounce hover:scale-105" size="lg">
                Se connecter
              </Button>
            </TabsContent>
          </Tabs>
        </Card>
      </div>
    </div>
  );
};

export default Auth;
