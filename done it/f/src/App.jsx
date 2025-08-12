import { useState, useEffect } from 'react'
import { BrowserRouter as Router, Routes, Route, Link, useParams, useNavigate } from 'react-router-dom'
import { Button } from '@/components/ui/button.jsx'
import { Input } from '@/components/ui/input.jsx'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { Badge } from '@/components/ui/badge.jsx'
import { Search, BookOpen, Star, Clock, TrendingUp, Eye, Heart, Calendar, User, Tag } from 'lucide-react'
import logo from './assets/logo.png'
import './App.css'

// API base URL
const API_BASE = '/api'

// Home component with Webtoon-style design
function Home() {
  const [searchQuery, setSearchQuery] = useState('')
  const [searchResults, setSearchResults] = useState([])
  const [popularManga, setPopularManga] = useState([])
  const [latestManga, setLatestManga] = useState([])
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  useEffect(() => {
    fetchPopularManga()
    fetchLatestManga()
  }, [])

  const fetchPopularManga = async () => {
    try {
      const response = await fetch(`${API_BASE}/manga/popular?limit=12`)
      const data = await response.json()
      setPopularManga(data.data || [])
    } catch (error) {
      console.error('Error fetching popular manga:', error)
    }
  }

  const fetchLatestManga = async () => {
    try {
      const response = await fetch(`${API_BASE}/manga/latest?limit=12`)
      const data = await response.json()
      setLatestManga(data.data || [])
    } catch (error) {
      console.error('Error fetching latest manga:', error)
    }
  }

  const handleSearch = async (e) => {
    e.preventDefault()
    if (!searchQuery.trim()) return

    setLoading(true)
    try {
      const response = await fetch(`${API_BASE}/manga/search?q=${encodeURIComponent(searchQuery)}`)
      const data = await response.json()
      setSearchResults(data.data || [])
    } catch (error) {
      console.error('Error searching manga:', error)
    } finally {
      setLoading(false)
    }
  }

  const getMangaTitle = (manga) => {
    return manga.attributes?.title?.en || 
           manga.attributes?.title?.['ja-ro'] || 
           Object.values(manga.attributes?.title || {})[0] || 
           'Untitled'
  }

  const getMangaDescription = (manga) => {
    const desc = manga.attributes?.description?.en || 
           Object.values(manga.attributes?.description || {})[0] || 
           'No description available'
    return desc.length > 150 ? desc.substring(0, 150) + '...' : desc
  }

  const getCoverImage = (manga) => {
    const coverRelation = manga.relationships?.find(rel => rel.type === 'cover_art')
    if (coverRelation) {
      return `https://uploads.mangadex.org/covers/${manga.id}/${coverRelation.attributes?.fileName}`
    }
    return '/placeholder-cover.jpg'
  }

  const getGenres = (manga) => {
    return manga.attributes?.tags?.slice(0, 3).map(tag => 
      tag.attributes?.name?.en || 'Unknown'
    ) || []
  }

  // Webtoon-style Hero Section
  const HeroSection = () => (
    <div className="relative bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 text-white py-20 mb-8">
      <div className="absolute inset-0 bg-black/20"></div>
      <div className="relative container mx-auto px-4 text-center">
        <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent">
          Discover Amazing Stories
        </h1>
        <p className="text-xl md:text-2xl mb-8 text-gray-200">
          Dive into a world of captivating manga and webtoons
        </p>
        <form onSubmit={handleSearch} className="flex gap-2 max-w-2xl mx-auto">
          <Input
            type="text"
            placeholder="Search for your next favorite story..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="flex-1 h-12 text-lg bg-white/10 border-white/20 text-white placeholder:text-gray-300"
          />
          <Button type="submit" disabled={loading} className="h-12 px-8 bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700">
            <Search className="h-5 w-5" />
          </Button>
        </form>
      </div>
    </div>
  )

  // Webtoon-style Manga Card
  const WebtoonMangaCard = ({ manga, index }) => (
    <Card 
      className="group cursor-pointer hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 bg-white border-0 shadow-lg overflow-hidden"
      onClick={() => navigate(`/manga/${manga.id}`)}
    >
      <div className="relative">
        <img 
          src={getCoverImage(manga)} 
          alt={getMangaTitle(manga)}
          className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
          onError={(e) => {
            e.target.src = '/placeholder-cover.jpg'
          }}
        />
        <div className="absolute top-2 left-2">
          <Badge className="bg-gradient-to-r from-pink-500 to-purple-600 text-white border-0">
            #{index + 1}
          </Badge>
        </div>
        <div className="absolute top-2 right-2 flex gap-1">
          <Badge variant="secondary" className="bg-black/50 text-white border-0">
            <Star className="h-3 w-3 mr-1" />
            4.8
          </Badge>
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
      </div>
      <CardContent className="p-4">
        <h3 className="font-bold text-lg mb-2 line-clamp-2 group-hover:text-purple-600 transition-colors">
          {getMangaTitle(manga)}
        </h3>
        <p className="text-sm text-gray-600 mb-3 line-clamp-2">
          {getMangaDescription(manga)}
        </p>
        <div className="flex flex-wrap gap-1 mb-3">
          {getGenres(manga).map((genre, idx) => (
            <Badge key={idx} variant="outline" className="text-xs">
              {genre}
            </Badge>
          ))}
        </div>
        <div className="flex items-center justify-between text-sm text-gray-500">
          <div className="flex items-center gap-1">
            <Eye className="h-4 w-4" />
            <span>12.5K</span>
          </div>
          <div className="flex items-center gap-1">
            <Heart className="h-4 w-4" />
            <span>2.1K</span>
          </div>
          <div className="flex items-center gap-1">
            <Calendar className="h-4 w-4" />
            <span>Updated</span>
          </div>
        </div>
      </CardContent>
    </Card>
  )

  // Webtoon-style Section
  const WebtoonSection = ({ manga, title, icon: Icon, gradient }) => (
    <div className="mb-12">
      <div className="flex items-center gap-3 mb-6">
        <div className={`p-3 rounded-full bg-gradient-to-r ${gradient}`}>
          <Icon className="h-6 w-6 text-white" />
        </div>
        <h2 className="text-3xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent">
          {title}
        </h2>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {manga.map((item, index) => (
          <WebtoonMangaCard key={item.id} manga={item} index={index} />
        ))}
      </div>
    </div>
  )

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <HeroSection />
      
      <div className="container mx-auto px-4 py-8">
        {/* Search Results */}
        {searchResults.length > 0 && (
          <WebtoonSection 
            manga={searchResults} 
            title="Search Results" 
            icon={Search}
            gradient="from-blue-500 to-cyan-500"
          />
        )}

        {/* Trending Section */}
        {popularManga.length > 0 && (
          <WebtoonSection 
            manga={popularManga} 
            title="Trending Now" 
            icon={TrendingUp}
            gradient="from-pink-500 to-rose-500"
          />
        )}

        {/* Latest Updates */}
        {latestManga.length > 0 && (
          <WebtoonSection 
            manga={latestManga} 
            title="Latest Updates" 
            icon={Clock}
            gradient="from-purple-500 to-indigo-500"
          />
        )}
      </div>
    </div>
  )
}

// Enhanced Manga Detail component with Webtoon styling
function MangaDetail() {
  const { id } = useParams()
  const [manga, setManga] = useState(null)
  const [chapters, setChapters] = useState([])
  const [loading, setLoading] = useState(true)
  const navigate = useNavigate()

  useEffect(() => {
    if (id) {
      fetchMangaDetails()
      fetchChapters()
    }
  }, [id])

  const fetchMangaDetails = async () => {
    try {
      const response = await fetch(`${API_BASE}/manga/${id}`)
      const data = await response.json()
      setManga(data.data)
    } catch (error) {
      console.error('Error fetching manga details:', error)
    }
  }

  const fetchChapters = async () => {
    try {
      const response = await fetch(`${API_BASE}/manga/${id}/chapters`)
      const data = await response.json()
      setChapters(data.data || [])
    } catch (error) {
      console.error('Error fetching chapters:', error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-purple-600 mx-auto mb-4"></div>
          <p className="text-xl text-gray-600">Loading amazing content...</p>
        </div>
      </div>
    )
  }

  if (!manga) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">Story Not Found</h1>
          <p className="text-gray-600 mb-8">The story you're looking for doesn't exist.</p>
          <Button onClick={() => navigate('/')} className="bg-gradient-to-r from-purple-500 to-pink-500">
            Back to Home
          </Button>
        </div>
      </div>
    )
  }

  const getMangaTitle = (manga) => {
    return manga.attributes?.title?.en || 
           manga.attributes?.title?.['ja-ro'] || 
           Object.values(manga.attributes?.title || {})[0] || 
           'Untitled'
  }

  const getMangaDescription = (manga) => {
    return manga.attributes?.description?.en || 
           Object.values(manga.attributes?.description || {})[0] || 
           'No description available'
  }

  const getCoverImage = (manga) => {
    const coverRelation = manga.relationships?.find(rel => rel.type === 'cover_art')
    if (coverRelation) {
      return `https://uploads.mangadx.org/covers/${manga.id}/${coverRelation.attributes?.fileName}`
    }
    return '/placeholder-cover.jpg'
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Hero Section */}
      <div className="relative bg-gradient-to-r from-purple-900 via-blue-900 to-indigo-900 text-white">
        <div className="absolute inset-0 bg-black/30"></div>
        <div className="relative container mx-auto px-4 py-16">
          <div className="grid md:grid-cols-3 gap-8 items-start">
            <div className="md:col-span-1">
              <div className="relative group">
                <img 
                  src={getCoverImage(manga)} 
                  alt={getMangaTitle(manga)}
                  className="w-full max-w-sm mx-auto rounded-2xl shadow-2xl group-hover:scale-105 transition-transform duration-300"
                  onError={(e) => {
                    e.target.src = '/placeholder-cover.jpg'
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent rounded-2xl"></div>
              </div>
            </div>
            <div className="md:col-span-2 space-y-6">
              <div>
                <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent">
                  {getMangaTitle(manga)}
                </h1>
                <div className="flex items-center gap-4 mb-6">
                  <Badge className="bg-gradient-to-r from-green-500 to-emerald-500 text-white border-0 px-3 py-1">
                    <span className="capitalize">{manga.attributes?.status || 'Unknown'}</span>
                  </Badge>
                  <div className="flex items-center gap-1 text-yellow-400">
                    <Star className="h-5 w-5 fill-current" />
                    <span className="font-semibold">4.8</span>
                    <span className="text-gray-300">(2.1K reviews)</span>
                  </div>
                </div>
              </div>

              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
                <h3 className="text-xl font-semibold mb-3">Synopsis</h3>
                <p className="text-gray-200 leading-relaxed">
                  {getMangaDescription(manga)}
                </p>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 text-center">
                  <Eye className="h-6 w-6 mx-auto mb-2 text-blue-400" />
                  <div className="text-2xl font-bold">125K</div>
                  <div className="text-sm text-gray-300">Views</div>
                </div>
                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 text-center">
                  <Heart className="h-6 w-6 mx-auto mb-2 text-red-400" />
                  <div className="text-2xl font-bold">21K</div>
                  <div className="text-sm text-gray-300">Likes</div>
                </div>
                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 text-center">
                  <BookOpen className="h-6 w-6 mx-auto mb-2 text-green-400" />
                  <div className="text-2xl font-bold">{chapters.length}</div>
                  <div className="text-sm text-gray-300">Chapters</div>
                </div>
                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 text-center">
                  <User className="h-6 w-6 mx-auto mb-2 text-purple-400" />
                  <div className="text-2xl font-bold">8.5K</div>
                  <div className="text-sm text-gray-300">Subscribers</div>
                </div>
              </div>

              {manga.attributes?.tags && (
                <div>
                  <h3 className="text-xl font-semibold mb-3 flex items-center gap-2">
                    <Tag className="h-5 w-5" />
                    Genres
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {manga.attributes.tags.slice(0, 8).map((tag) => (
                      <Badge key={tag.id} variant="secondary" className="bg-white/20 text-white border-0 hover:bg-white/30">
                        {tag.attributes?.name?.en || 'Unknown'}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Chapters Section */}
      <div className="container mx-auto px-4 py-12">
        <div className="bg-white rounded-2xl shadow-xl p-8">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent">
              Episodes
            </h2>
            <Button className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600">
              Subscribe for Updates
            </Button>
          </div>
          
          <div className="space-y-3">
            {chapters.map((chapter, index) => (
              <Card 
                key={chapter.id} 
                className="group cursor-pointer hover:shadow-lg transition-all duration-200 border-0 shadow-sm hover:bg-gradient-to-r hover:from-purple-50 hover:to-pink-50"
                onClick={() => navigate(`/reader/${chapter.id}`)}
              >
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center text-white font-bold">
                        {chapter.attributes?.chapter || index + 1}
                      </div>
                      <div>
                        <h3 className="font-semibold text-lg group-hover:text-purple-600 transition-colors">
                          Episode {chapter.attributes?.chapter || index + 1}
                          {chapter.attributes?.title && `: ${chapter.attributes.title}`}
                        </h3>
                        <div className="flex items-center gap-4 text-sm text-gray-500">
                          <span className="flex items-center gap-1">
                            <Calendar className="h-4 w-4" />
                            2 days ago
                          </span>
                          <span className="flex items-center gap-1">
                            <BookOpen className="h-4 w-4" />
                            {chapter.attributes?.pages || 0} pages
                          </span>
                          <span className="flex items-center gap-1">
                            <Eye className="h-4 w-4" />
                            1.2K views
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge variant="outline" className="text-xs">
                        {chapter.attributes?.translatedLanguage?.toUpperCase() || 'EN'}
                      </Badge>
                      <Button variant="ghost" size="sm" className="group-hover:bg-purple-100">
                        <BookOpen className="h-4 w-4 mr-2" />
                        Read
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

// Enhanced Reader component with Webtoon-style vertical scrolling
function Reader() {
  const { chapterId } = useParams()
  const [pages, setPages] = useState([])
  const [loading, setLoading] = useState(true)
  const [currentPage, setCurrentPage] = useState(0)

  useEffect(() => {
    if (chapterId) {
      fetchPages()
    }
  }, [chapterId])

  const fetchPages = async () => {
    try {
      const response = await fetch(`${API_BASE}/chapter/${chapterId}/pages`)
      const data = await response.json()
      
      if (data.baseUrl && data.chapter) {
        const baseUrl = data.baseUrl
        const hash = data.chapter.hash
        const pageFiles = data.chapter.data || []
        
        const pageUrls = pageFiles.map(file => `${baseUrl}/data/${hash}/${file}`)
        setPages(pageUrls)
      }
    } catch (error) {
      console.error('Error fetching pages:', error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY
      const windowHeight = window.innerHeight
      const newCurrentPage = Math.floor(scrollPosition / windowHeight)
      setCurrentPage(Math.min(newCurrentPage, pages.length - 1))
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [pages.length])

  if (loading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-center text-white">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-purple-600 mx-auto mb-4"></div>
          <p className="text-xl">Loading episode...</p>
        </div>
      </div>
    )
  }

  if (pages.length === 0) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-center text-white">
          <h1 className="text-4xl font-bold mb-4">Episode Not Available</h1>
          <p className="text-gray-400">This episode is currently unavailable.</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-black">
      {/* Reading Progress Bar */}
      <div className="fixed top-0 left-0 w-full h-1 bg-gray-800 z-50">
        <div 
          className="h-full bg-gradient-to-r from-purple-500 to-pink-500 transition-all duration-300"
          style={{ width: `${((currentPage + 1) / pages.length) * 100}%` }}
        ></div>
      </div>

      {/* Page Counter */}
      <div className="fixed top-4 right-4 bg-black/80 backdrop-blur-sm text-white px-4 py-2 rounded-full z-40">
        <span className="text-sm font-medium">
          {currentPage + 1} / {pages.length}
        </span>
      </div>

      {/* Webtoon-style vertical layout */}
      <div className="max-w-4xl mx-auto">
        {pages.map((pageUrl, index) => (
          <div key={index} className="relative min-h-screen flex items-center justify-center p-4">
            <img 
              src={pageUrl}
              alt={`Page ${index + 1}`}
              className="max-w-full h-auto rounded-lg shadow-2xl"
              loading="lazy"
              style={{ maxHeight: '95vh' }}
            />
            {index < pages.length - 1 && (
              <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 text-white/50 text-sm">
                Scroll to continue
              </div>
            )}
          </div>
        ))}
        
        {/* End of episode */}
        <div className="text-center py-16 text-white">
          <h2 className="text-3xl font-bold mb-4">End of Episode</h2>
          <p className="text-gray-400 mb-8">Thanks for reading!</p>
          <Button 
            onClick={() => window.history.back()} 
            className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600"
          >
            Back to Episodes
          </Button>
        </div>
      </div>
    </div>
  )
}

// Main App component with enhanced Webtoon-style header
function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
        {/* Enhanced Header */}
        <header className="bg-white/95 backdrop-blur-sm shadow-lg border-b border-gray-200/50 sticky top-0 z-50">
          <div className="container mx-auto px-4 py-4">
            <div className="flex items-center justify-between">
              <Link to="/" className="flex items-center space-x-3 group">
                <div className="relative">
                  <img src={logo} alt="DoneIt Logo" className="h-12 w-auto group-hover:scale-110 transition-transform duration-200" />
                  <div className="absolute inset-0 bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-full blur-xl group-hover:blur-2xl transition-all duration-200"></div>
                </div>
                <span className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                  DoneIt
                </span>
              </Link>
              <nav className="hidden md:flex items-center space-x-8">
                <Link to="/" className="text-gray-700 hover:text-purple-600 font-medium transition-colors duration-200 relative group">
                  Home
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-purple-500 to-pink-500 group-hover:w-full transition-all duration-200"></span>
                </Link>
                <Link to="/trending" className="text-gray-700 hover:text-purple-600 font-medium transition-colors duration-200 relative group">
                  Trending
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-purple-500 to-pink-500 group-hover:w-full transition-all duration-200"></span>
                </Link>
                <Link to="/latest" className="text-gray-700 hover:text-purple-600 font-medium transition-colors duration-200 relative group">
                  Latest
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-purple-500 to-pink-500 group-hover:w-full transition-all duration-200"></span>
                </Link>
                <Button className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white border-0 shadow-lg hover:shadow-xl transition-all duration-200">
                  Subscribe
                </Button>
              </nav>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/manga/:id" element={<MangaDetail />} />
            <Route path="/reader/:chapterId" element={<Reader />} />
          </Routes>
        </main>

        {/* Enhanced Footer */}
        <footer className="bg-gradient-to-r from-gray-900 via-purple-900 to-indigo-900 text-white py-12 mt-16">
          <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-4 gap-8">
              <div className="md:col-span-2">
                <div className="flex items-center space-x-3 mb-4">
                  <img src={logo} alt="DoneIt Logo" className="h-10 w-auto" />
                  <span className="text-2xl font-bold bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent">
                    DoneIt
                  </span>
                </div>
                <p className="text-gray-300 mb-4 max-w-md">
                  Discover amazing stories and dive into captivating manga and webtoons. 
                  Your next favorite story is just a click away.
                </p>
                <div className="flex space-x-4">
                  <Button variant="ghost" size="sm" className="text-gray-300 hover:text-white hover:bg-white/10">
                    <Heart className="h-4 w-4 mr-2" />
                    Follow
                  </Button>
                  <Button variant="ghost" size="sm" className="text-gray-300 hover:text-white hover:bg-white/10">
                    <Star className="h-4 w-4 mr-2" />
                    Rate
                  </Button>
                </div>
              </div>
              <div>
                <h3 className="font-semibold mb-4">Explore</h3>
                <ul className="space-y-2 text-gray-300">
                  <li><Link to="/" className="hover:text-white transition-colors">Popular</Link></li>
                  <li><Link to="/" className="hover:text-white transition-colors">Latest</Link></li>
                  <li><Link to="/" className="hover:text-white transition-colors">Trending</Link></li>
                  <li><Link to="/" className="hover:text-white transition-colors">Genres</Link></li>
                </ul>
              </div>
              <div>
                <h3 className="font-semibold mb-4">Support</h3>
                <ul className="space-y-2 text-gray-300">
                  <li><a href="#" className="hover:text-white transition-colors">Help Center</a></li>
                  <li><a href="#" className="hover:text-white transition-colors">Contact Us</a></li>
                  <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
                  <li><a href="#" className="hover:text-white transition-colors">Terms of Service</a></li>
                </ul>
              </div>
            </div>
            <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-400">
              <p>&copy; 2025 DoneIt. All rights reserved.</p>
              <p className="text-sm mt-2">
                Powered by MangaDx API • Made with ❤️ for manga lovers
              </p>
            </div>
          </div>
        </footer>
      </div>
    </Router>
  )
}

export default App

