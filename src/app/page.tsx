"use client"

import { useState } from "react"
import { Home, Compass, PlusCircle, Bell, User, Play, Heart, MessageCircle, Share2, TrendingUp, Clock, Users, Crown } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Progress } from "@/components/ui/progress"

// Mock data para demonstração
const mockStories = [
  {
    id: 1,
    title: "Amor ou Vingança?",
    creator: "Maria Silva",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Maria",
    thumbnail: "https://images.unsplash.com/photo-1485846234645-a62644f84728?w=400&h=700&fit=crop",
    views: "12.5K",
    votes: 1847,
    timeLeft: "2:34",
    genre: "Drama",
    isLive: true,
    voteQuestion: "Ana deve perdoar João?",
    voteOptions: [
      { id: "sim", text: "Sim, dar uma chance", votes: 67 },
      { id: "nao", text: "Não, seguir em frente", votes: 33 }
    ]
  },
  {
    id: 2,
    title: "Mistério na Mansão",
    creator: "Pedro Costa",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Pedro",
    thumbnail: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=400&h=700&fit=crop",
    views: "8.2K",
    votes: 1234,
    timeLeft: "4:12",
    genre: "Suspense",
    isLive: true,
    voteQuestion: "Quem é o culpado?",
    voteOptions: [
      { id: "mordomo", text: "O mordomo", votes: 45 },
      { id: "herdeira", text: "A herdeira", votes: 35 },
      { id: "advogado", text: "O advogado", votes: 20 }
    ]
  },
  {
    id: 3,
    title: "Desafio Culinário",
    creator: "Ana Ferreira",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Ana",
    thumbnail: "https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=400&h=700&fit=crop",
    views: "15.8K",
    votes: 2156,
    timeLeft: "1:45",
    genre: "Reality",
    isLive: true,
    voteQuestion: "Qual prato fazer?",
    voteOptions: [
      { id: "massa", text: "Massa italiana", votes: 52 },
      { id: "sushi", text: "Sushi fusion", votes: 48 }
    ]
  },
  {
    id: 4,
    title: "Coração Dividido",
    creator: "Lucas Oliveira",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Lucas",
    thumbnail: "https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?w=400&h=700&fit=crop",
    views: "9.4K",
    votes: 1567,
    timeLeft: "3:28",
    genre: "Romance",
    isLive: false,
    voteQuestion: "Com quem ficar?",
    voteOptions: [
      { id: "ex", text: "Voltar com o ex", votes: 41 },
      { id: "novo", text: "Conhecer alguém novo", votes: 59 }
    ]
  }
]

export default function CenaLive() {
  const [activeTab, setActiveTab] = useState("home")
  const [selectedStory, setSelectedStory] = useState<number | null>(null)
  const [selectedVote, setSelectedVote] = useState<string | null>(null)
  const [hasVoted, setHasVoted] = useState(false)

  const currentStory = selectedStory !== null ? mockStories.find(s => s.id === selectedStory) : null

  const handleVote = (optionId: string) => {
    setSelectedVote(optionId)
    setHasVoted(true)
    // Simular envio de voto
    setTimeout(() => {
      // Feedback visual
    }, 300)
  }

  if (selectedStory !== null && currentStory) {
    return (
      <div className="fixed inset-0 bg-black z-50">
        {/* Video Player Full Screen */}
        <div className="relative h-full w-full">
          {/* Background Video Thumbnail */}
          <div 
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${currentStory.thumbnail})` }}
          >
            <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/80" />
          </div>

          {/* Top Bar */}
          <div className="absolute top-0 left-0 right-0 p-4 flex items-center justify-between z-10">
            <button 
              onClick={() => setSelectedStory(null)}
              className="text-white"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            
            <div className="flex items-center gap-2">
              {currentStory.isLive && (
                <Badge className="bg-red-600 text-white border-0 animate-pulse">
                  <span className="w-2 h-2 bg-white rounded-full mr-1" />
                  AO VIVO
                </Badge>
              )}
              <Badge variant="secondary" className="bg-white/20 text-white border-0 backdrop-blur-sm">
                {currentStory.genre}
              </Badge>
            </div>
          </div>

          {/* Creator Info */}
          <div className="absolute top-16 left-4 right-4 flex items-center gap-3 z-10">
            <Avatar className="w-12 h-12 border-2 border-white">
              <AvatarImage src={currentStory.avatar} />
              <AvatarFallback>{currentStory.creator[0]}</AvatarFallback>
            </Avatar>
            <div className="flex-1">
              <h3 className="text-white font-semibold">{currentStory.creator}</h3>
              <p className="text-white/80 text-sm">{currentStory.title}</p>
            </div>
            <Button size="sm" className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white border-0">
              Seguir
            </Button>
          </div>

          {/* Side Actions */}
          <div className="absolute right-4 bottom-32 flex flex-col gap-6 z-10">
            <button className="flex flex-col items-center gap-1 text-white">
              <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center hover:bg-white/30 transition-all">
                <Heart className="w-6 h-6" />
              </div>
              <span className="text-xs font-medium">2.4K</span>
            </button>
            
            <button className="flex flex-col items-center gap-1 text-white">
              <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center hover:bg-white/30 transition-all">
                <MessageCircle className="w-6 h-6" />
              </div>
              <span className="text-xs font-medium">847</span>
            </button>
            
            <button className="flex flex-col items-center gap-1 text-white">
              <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center hover:bg-white/30 transition-all">
                <Share2 className="w-6 h-6" />
              </div>
              <span className="text-xs font-medium">Share</span>
            </button>
          </div>

          {/* Voting Interface */}
          <div className="absolute bottom-0 left-0 right-0 p-4 z-10">
            <div className="bg-gradient-to-t from-black/90 to-transparent p-6 rounded-t-3xl backdrop-blur-md">
              {/* Timer */}
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2 text-white">
                  <Clock className="w-5 h-5 text-yellow-400" />
                  <span className="font-bold text-lg">{currentStory.timeLeft}</span>
                  <span className="text-sm text-white/70">para votar</span>
                </div>
                <div className="flex items-center gap-2 text-white/80">
                  <Users className="w-4 h-4" />
                  <span className="text-sm">{currentStory.votes} votos</span>
                </div>
              </div>

              {/* Question */}
              <h3 className="text-white text-xl font-bold mb-4">{currentStory.voteQuestion}</h3>

              {/* Vote Options */}
              <div className="space-y-3 mb-4">
                {currentStory.voteOptions.map((option) => (
                  <button
                    key={option.id}
                    onClick={() => !hasVoted && handleVote(option.id)}
                    disabled={hasVoted}
                    className={`w-full p-4 rounded-2xl transition-all ${
                      hasVoted
                        ? selectedVote === option.id
                          ? "bg-gradient-to-r from-purple-600 to-pink-600 text-white scale-105"
                          : "bg-white/10 text-white/50"
                        : "bg-white/20 hover:bg-white/30 text-white backdrop-blur-sm"
                    }`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-semibold">{option.text}</span>
                      {hasVoted && <span className="text-sm">{option.votes}%</span>}
                    </div>
                    {hasVoted && (
                      <Progress value={option.votes} className="h-2" />
                    )}
                  </button>
                ))}
              </div>

              {/* Gold Vote CTA */}
              {!hasVoted && (
                <Button className="w-full bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-600 hover:to-orange-600 text-white font-bold py-6 rounded-2xl shadow-lg">
                  <Crown className="w-5 h-5 mr-2" />
                  Voto de Ouro (10x poder)
                </Button>
              )}

              {hasVoted && (
                <div className="text-center text-white/70 text-sm mt-2">
                  ✨ Voto registrado! Aguarde o próximo episódio...
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 bg-gradient-to-b from-black to-transparent z-40 px-4 py-4">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            Cena Live
          </h1>
          <div className="flex items-center gap-2">
            <Badge className="bg-yellow-500/20 text-yellow-400 border-yellow-500/30">
              <Crown className="w-3 h-3 mr-1" />
              Pro
            </Badge>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="pt-20 pb-24 px-4">
        {activeTab === "home" && (
          <div className="space-y-6">
            {/* Trending Section */}
            <div className="flex items-center gap-2 mb-4">
              <TrendingUp className="w-5 h-5 text-pink-400" />
              <h2 className="text-lg font-bold">Em Alta Agora</h2>
            </div>

            {/* Stories Grid */}
            <div className="grid grid-cols-2 gap-4">
              {mockStories.map((story) => (
                <button
                  key={story.id}
                  onClick={() => {
                    setSelectedStory(story.id)
                    setHasVoted(false)
                    setSelectedVote(null)
                  }}
                  className="relative group"
                >
                  {/* Thumbnail */}
                  <div className="relative aspect-[9/16] rounded-2xl overflow-hidden">
                    <img 
                      src={story.thumbnail} 
                      alt={story.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/80" />
                    
                    {/* Live Badge */}
                    {story.isLive && (
                      <div className="absolute top-2 left-2">
                        <Badge className="bg-red-600 text-white border-0 text-xs animate-pulse">
                          <span className="w-1.5 h-1.5 bg-white rounded-full mr-1" />
                          LIVE
                        </Badge>
                      </div>
                    )}

                    {/* Genre Badge */}
                    <div className="absolute top-2 right-2">
                      <Badge variant="secondary" className="bg-white/20 text-white border-0 text-xs backdrop-blur-sm">
                        {story.genre}
                      </Badge>
                    </div>

                    {/* Play Icon */}
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <div className="w-16 h-16 rounded-full bg-white/30 backdrop-blur-sm flex items-center justify-center">
                        <Play className="w-8 h-8 text-white fill-white" />
                      </div>
                    </div>

                    {/* Info Overlay */}
                    <div className="absolute bottom-0 left-0 right-0 p-3">
                      <h3 className="text-white font-bold text-sm mb-1 line-clamp-1">{story.title}</h3>
                      <div className="flex items-center gap-2 mb-2">
                        <Avatar className="w-5 h-5 border border-white">
                          <AvatarImage src={story.avatar} />
                          <AvatarFallback className="text-xs">{story.creator[0]}</AvatarFallback>
                        </Avatar>
                        <span className="text-white/80 text-xs">{story.creator}</span>
                      </div>
                      <div className="flex items-center justify-between text-xs text-white/70">
                        <span className="flex items-center gap-1">
                          <Users className="w-3 h-3" />
                          {story.views}
                        </span>
                        {story.isLive && (
                          <span className="flex items-center gap-1 text-yellow-400">
                            <Clock className="w-3 h-3" />
                            {story.timeLeft}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </button>
              ))}
            </div>

            {/* CTA Section */}
            <div className="mt-8 p-6 rounded-3xl bg-gradient-to-br from-purple-600/20 to-pink-600/20 border border-purple-500/30 backdrop-blur-sm">
              <h3 className="text-xl font-bold mb-2">Crie sua história!</h3>
              <p className="text-white/70 text-sm mb-4">
                Grave um vídeo de 15 segundos e deixe a audiência decidir o que acontece a seguir.
              </p>
              <Button className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-bold py-6 rounded-2xl">
                <PlusCircle className="w-5 h-5 mr-2" />
                Começar Story Chain
              </Button>
            </div>
          </div>
        )}

        {activeTab === "explore" && (
          <div className="text-center py-20">
            <Compass className="w-16 h-16 mx-auto mb-4 text-purple-400" />
            <h2 className="text-2xl font-bold mb-2">Explorar</h2>
            <p className="text-white/60">Descubra novos canais e géneros</p>
          </div>
        )}

        {activeTab === "notifications" && (
          <div className="text-center py-20">
            <Bell className="w-16 h-16 mx-auto mb-4 text-purple-400" />
            <h2 className="text-2xl font-bold mb-2">Notificações</h2>
            <p className="text-white/60">Votos, castings e novos episódios</p>
          </div>
        )}

        {activeTab === "profile" && (
          <div className="text-center py-20">
            <User className="w-16 h-16 mx-auto mb-4 text-purple-400" />
            <h2 className="text-2xl font-bold mb-2">Seu Canal</h2>
            <p className="text-white/60">Gerencie suas histórias e estatísticas</p>
          </div>
        )}
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-black/95 backdrop-blur-lg border-t border-white/10 z-40">
        <div className="flex items-center justify-around py-2">
          <button
            onClick={() => setActiveTab("home")}
            className={`flex flex-col items-center gap-1 p-2 transition-colors ${
              activeTab === "home" ? "text-purple-400" : "text-white/60"
            }`}
          >
            <Home className="w-6 h-6" />
            <span className="text-xs font-medium">Home</span>
          </button>

          <button
            onClick={() => setActiveTab("explore")}
            className={`flex flex-col items-center gap-1 p-2 transition-colors ${
              activeTab === "explore" ? "text-purple-400" : "text-white/60"
            }`}
          >
            <Compass className="w-6 h-6" />
            <span className="text-xs font-medium">Explorar</span>
          </button>

          <button
            onClick={() => setActiveTab("create")}
            className="relative -mt-6"
          >
            <div className="w-16 h-16 rounded-full bg-gradient-to-r from-purple-600 to-pink-600 flex items-center justify-center shadow-lg shadow-purple-500/50">
              <PlusCircle className="w-8 h-8 text-white" />
            </div>
          </button>

          <button
            onClick={() => setActiveTab("notifications")}
            className={`flex flex-col items-center gap-1 p-2 transition-colors ${
              activeTab === "notifications" ? "text-purple-400" : "text-white/60"
            }`}
          >
            <div className="relative">
              <Bell className="w-6 h-6" />
              <span className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full" />
            </div>
            <span className="text-xs font-medium">Alertas</span>
          </button>

          <button
            onClick={() => setActiveTab("profile")}
            className={`flex flex-col items-center gap-1 p-2 transition-colors ${
              activeTab === "profile" ? "text-purple-400" : "text-white/60"
            }`}
          >
            <User className="w-6 h-6" />
            <span className="text-xs font-medium">Perfil</span>
          </button>
        </div>
      </nav>
    </div>
  )
}
